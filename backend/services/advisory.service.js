const Advisory = require('../models/advisory.model.js');
const Farm = require('../models/farm.model.js');
const AppError = require('../utils/AppError.js');
const auditService = require('./audit.service.js');

const normalizeKey = (value = '') => String(value).trim().toLowerCase().replace(/\s+/g, '');
const normalizeCropKey = (value = '') => { const key = normalizeKey(value); return key.endsWith('s') && !key.endsWith('ss') ? key.slice(0, -1) : key; };
const stageFor = (advisory, stage) => advisory?.stages?.find((item) => item.stageName.toLowerCase() === String(stage || '').trim().toLowerCase()) || advisory?.stages?.[0] || null;
const findBestMatch = (records, crop, soil) => { const cropKey = normalizeCropKey(crop); const soilKey = normalizeKey(soil); const matches = (item) => { const crops = (item.crops?.length ? item.crops : [item.cropName]).map(normalizeCropKey); const soils = (item.soils?.length ? item.soils : [item.soilType]).map(normalizeKey); return crops.includes(cropKey) && (soils.includes(soilKey) || soils.includes('any')); }; const exact = records.find(matches); return exact ? { advisory: exact, match: 'exact' } : { advisory: null, match: 'none' }; };
const findAllMatches = (records, crop, soil) => { const cropKey = normalizeCropKey(crop); const soilKey = normalizeKey(soil); return records.filter((item) => { const crops = (item.crops?.length ? item.crops : [item.cropName]).map(normalizeCropKey); const soils = (item.soils?.length ? item.soils : [item.soilType]).map(normalizeKey); return crops.includes(cropKey) && (soils.includes(soilKey) || soils.includes('any')); }); };
const getPublished = () => Advisory.find({ status: 'published' }).lean();
const getAdvisoryService = async ({ crop, soil, stage }) => { const match = findBestMatch(await getPublished(), crop, soil); if (!match.advisory) throw new AppError('No advisory is available for this crop yet', 404); return { advisory: match.advisory, activeStage: stageFor(match.advisory, stage), match: match.match, availableStages: Farm.CROP_STAGES }; };
const getForMyFieldsService = async (userId) => { const farm = await Farm.findOne({ user: userId }).lean(); const published = await getPublished(); return (farm?.fields || []).flatMap((field) => field.mainCrops.flatMap((crop) => { const matches = findAllMatches(published, crop, field.soilType); return (matches.length ? matches : [null]).map((advisory) => ({ fieldId: field._id, fieldName: field.fieldName, crop, soil: field.soilType, stage: field.currentCropStage, match: advisory ? 'exact' : 'none', advisory, activeStage: stageFor(advisory, field.currentCropStage) })); })); };
const getMetadataService = async () => { const records = await getPublished(); return { crops: [...new Set(records.map((item) => item.cropName))].sort(), soils: [...new Set(records.map((item) => item.soilType))].sort(), stages: Farm.CROP_STAGES }; };
const prepare = (body, userId, existing = {}) => {
  const allowed = ['cropName', 'soilType', 'overview', 'soilGuidance', 'stages', 'microclimateRisks', 'status', 'category', 'crops', 'soils', 'content', 'images'];
  const data = Object.fromEntries(allowed.filter((key) => body[key] !== undefined).map((key) => [key, body[key]]));
  if (!data.cropName || !data.soilType) throw new AppError('cropName and soilType are required', 400);
  data.crops = Array.isArray(data.crops) && data.crops.length ? data.crops : [data.cropName];
  data.soils = Array.isArray(data.soils) && data.soils.length ? data.soils : [data.soilType];
  data.category = data.category || 'Crop Care';
  data.content = data.content || data.overview?.summary || 'Review this guidance with current field conditions.';
  data.images = Array.isArray(data.images) ? data.images : (data.overview?.coverImage ? [data.overview.coverImage] : []);
  const inputOverview = data.overview || {};
  data.overview = {
    title: inputOverview.title || `${data.cropName} advisory`,
    sowingWindow: inputOverview.sowingWindow || 'Seasonal guidance',
    optimalPh: inputOverview.optimalPh || 'Not specified',
    temperatureRange: inputOverview.temperatureRange || {},
    waterRequirement: inputOverview.waterRequirement || 'Follow local conditions',
    summary: inputOverview.summary || 'Review this guidance with current field conditions.',
    coverImage: inputOverview.coverImage || 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
  };
  data.soilGuidance = { moistureRetention: 'Review soil moisture regularly', aeration: 'Maintain healthy soil structure', nutrientManagement: 'Apply nutrients based on soil testing', fertilizerBuffer: 'Follow label recommendations', drainageTip: 'Keep drainage channels clear', ...(data.soilGuidance || {}) };
  data.stages = Array.isArray(data.stages) && data.stages.length ? data.stages : [{ stageName: Farm.CROP_STAGES[0], title: data.overview.title, description: data.overview.summary, imageUrl: data.overview.coverImage, imageCaption: '', keyPractices: ['Monitor the field and adjust practices to current conditions.'] }];
  data.cropKey = normalizeCropKey(data.cropName); data.soilKey = normalizeKey(data.soilType); data.updatedBy = userId; if (!existing.createdBy) data.createdBy = userId; return data;
};
const adminList = (query) => Advisory.find({ ...(query.status ? { status: query.status } : {}), ...(query.crop ? { cropKey: normalizeCropKey(query.crop) } : {}) }).sort({ updatedAt: -1 });
const adminCreate = async (body, userId, req) => { const item = await Advisory.create({ ...prepare(body, userId), status: 'draft' }); if (req) auditService.log({ req, action: 'ADVISORY_CREATE', resourceType: 'Advisory', resourceId: item._id }); return item; };
const adminUpdate = async (id, body, userId) => { const item = await Advisory.findById(id); if (!item) throw new AppError('Advisory not found', 404); Object.assign(item, prepare({ ...item.toObject(), ...body }, userId, item)); return item.save(); };
const adminStatus = async (id, status, userId, req) => { if (!['draft', 'published'].includes(status)) throw new AppError('Invalid status', 400); const item = await Advisory.findByIdAndUpdate(id, { status, updatedBy: userId }, { new: true }); if (!item) throw new AppError('Advisory not found', 404); if (req) auditService.log({ req, action: status === 'published' ? 'ADVISORY_PUBLISH' : 'ADVISORY_UNPUBLISH', resourceType: 'Advisory', resourceId: id }); return item; };
const adminDelete = async (id) => { const item = await Advisory.findByIdAndDelete(id); if (!item) throw new AppError('Advisory not found', 404); return item; };
const getForSelectedFarmService = async (userId, farmId) => {
  const farm = await Farm.findOne({ user: userId, ...(farmId ? { _id: farmId } : {}) }).lean();
  const published = await getPublished();
  return (farm?.fields || []).flatMap((field) => field.mainCrops.flatMap((crop) => {
    const matches = findAllMatches(published, crop, field.soilType);
    return (matches.length ? matches : [null]).map((advisory) => ({ fieldId: field._id, fieldName: field.fieldName, crop, soil: field.soilType, stage: field.currentCropStage, match: advisory ? 'exact' : 'none', advisory, activeStage: stageFor(advisory, field.currentCropStage) }));
  }));
};
const adminImport = async (items, userId) => { const result = { created: 0, updated: 0, rejected: [] }; if (!Array.isArray(items)) throw new AppError('Import must be a JSON array', 400); for (const [index, body] of items.entries()) { try { const data = prepare(body, userId); const existing = await Advisory.exists({ cropKey: data.cropKey, soilKey: data.soilKey }); await Advisory.findOneAndUpdate({ cropKey: data.cropKey, soilKey: data.soilKey }, { ...data, status: 'draft' }, { upsert: true, new: true, setDefaultsOnInsert: true }); result[existing ? 'updated' : 'created'] += 1; } catch (error) { result.rejected.push({ index, reason: error.message }); } } return result; };
module.exports = { normalizeKey, normalizeCropKey, findBestMatch, stageFor, getAdvisoryService, getForMyFieldsService, getForSelectedFarmService, getMetadataService, adminList, adminCreate, adminUpdate, adminStatus, adminDelete, adminImport };
