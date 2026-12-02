const mongoose = require('mongoose');
const Farm = require('../models/farm.model');
const Users = require('../models/users.model');
const Advisory = require('../models/advisory.model');
const AuditLog = require('../models/auditLog.model');
const Task = require('../models/task.model');
const measurementUnitService = require('./measurementUnit.service');

const fetchByCropAreaService = async (userId, farmId, requestedUnit) => {
  const areaUnits = await measurementUnitService.getActiveUnits('area');
  const unitMap = new Map(areaUnits.map((u) => [u.code, u]));
  const defaultAreaUnit = areaUnits.find((u) => u.isDefault) || areaUnits[0];

  const farm = await Farm.findOne({ user: userId, ...(farmId ? { _id: farmId } : {}) });
  if (!farm) {
    const target = (requestedUnit && unitMap.get(requestedUnit)) || defaultAreaUnit;
    return { farmName: 'My Farm', totalArea: 0, fieldCount: 0, unit: target?.code || 'hectares', unitName: target?.name || 'Hectares', unitSymbol: target?.symbol || 'ha', cropByArea: [] };
  }

  const fieldUnits = new Set(farm.fields.map((field) => field.areaUnit || defaultAreaUnit?.code || 'hectares'));
  const targetUnit = (requestedUnit && unitMap.get(requestedUnit))
    || (fieldUnits.size === 1 ? unitMap.get([...fieldUnits][0]) : null)
    || defaultAreaUnit;

  const grouped = new Map();
  let totalArea = 0;
  farm.fields.forEach((field) => {
    const sourceUnit = unitMap.get(field.areaUnit || defaultAreaUnit?.code) || defaultAreaUnit;
    const area = measurementUnitService.convertMeasurement(field.fieldArea, sourceUnit, targetUnit);
    totalArea += area;
    const crops = field.mainCrops.length ? field.mainCrops : ['Unknown'];
    crops.forEach((crop) => grouped.set(crop, (grouped.get(crop) || 0) + area / crops.length));
  });

  const cropByArea = [...grouped.entries()].map(([name, area]) => ({
    name,
    area: Number(area.toFixed(2)),
    percentage: totalArea ? Number((area / totalArea * 100).toFixed(2)) : 0,
  }));

  const now = new Date();
  const dayEnd = new Date(now); dayEnd.setHours(23, 59, 59, 999);
  const dayStart = new Date(now); dayStart.setHours(0, 0, 0, 0);
  const weekStart = new Date(dayStart); weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7));
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const ownerId = mongoose.Types.ObjectId.isValid(userId) ? new mongoose.Types.ObjectId(userId) : userId;

  const [daily, weekly, monthly] = await Promise.all([dayStart, weekStart, monthStart].map((start) => Task.aggregate([
    { $match: { user: ownerId, farm: farm._id, date: { $gte: start, $lte: dayEnd } } },
    { $group: { _id: null, total: { $sum: { $ifNull: ['$totalExpense', '$expense'] } } } },
  ])));
  const cost = (result) => Number((result[0]?.total || 0).toFixed(2));
  return {
    farmName: farm.farmName,
    totalArea: Number(totalArea.toFixed(2)),
    fieldCount: farm.fields.length,
    unit: targetUnit?.code || 'hectares',
    unitName: targetUnit?.name || 'Hectares',
    unitSymbol: targetUnit?.symbol || 'ha',
    cropByArea,
    costAnalytics: { daily: cost(daily), weekly: cost(weekly), monthly: cost(monthly) },
  };
};
const bounds = (date) => { const end = new Date(date || Date.now()); end.setHours(23, 59, 59, 999); const start = new Date(end); start.setHours(0, 0, 0, 0); return { start, end }; };
const fetchAdminStatsService = async (date) => { const { start, end } = bounds(date); const [totalUsers, fields, published, drafts, active] = await Promise.all([Users.countDocuments(), Farm.aggregate([{ $unwind: '$fields' }, { $count: 'count' }]), Advisory.countDocuments({ status: 'published' }), Advisory.countDocuments({ status: 'draft' }), AuditLog.distinct('actorId', { actorId: { $ne: null }, timestamp: { $gte: start, $lte: end } })]); return { totalUsers, dailyActiveUsers: active.length, totalFields: fields[0]?.count || 0, published, drafts, date: start.toISOString().slice(0, 10) }; };
const fetchAuditLogsService = async ({ date, actor, action, resourceType, outcome, page = 1, limit = 25 }) => { const filter = {}; if (date) { const range = bounds(date); filter.timestamp = { $gte: range.start, $lte: range.end }; } if (actor) filter.actorUsername = new RegExp(String(actor).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'); if (action) filter.action = action; if (resourceType) filter.resourceType = resourceType; if (outcome) filter.outcome = outcome; const size = Math.min(Math.max(Number(limit) || 25, 1), 100); const current = Math.max(Number(page) || 1, 1); const [items, total] = await Promise.all([AuditLog.find(filter).sort({ timestamp: -1 }).skip((current - 1) * size).limit(size).lean(), AuditLog.countDocuments(filter)]); return { items, total, page: current, pages: Math.ceil(total / size) }; };
module.exports = { fetchByCropAreaService, fetchAdminStatsService, fetchAuditLogsService };
