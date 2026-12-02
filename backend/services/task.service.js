const Task = require('../models/task.model');
const Farm = require('../models/farm.model');
const Users = require('../models/users.model');
const AppError = require('../utils/AppError');
const measurementUnitService = require('./measurementUnit.service');
const FARM_STAGES = Farm.CROP_STAGES;

const getOwnedField = async (fieldId, userId) => {
  const farm = await Farm.findOne({ user: userId });
  const field = farm?.fields.id(fieldId);
  if (!field) throw new AppError('Field not found', 404);
  return field;
};
const getOwnedFarm = async (farmId, userId) => {
  const farm = await Farm.findOne({ user: userId, ...(farmId ? { _id: farmId } : {}) });
  if (!farm) throw new AppError('Selected farm not found', 404);
  return farm;
};

const validateActivity = (data) => {
  const { type, field, date } = data || {};
  if (!type || !field || !date) throw new AppError('type, field and date are required', 400);
  if (!Task.ACTIVITY_TYPES.includes(type)) throw new AppError('Invalid activity type', 400);
  if (data.farmStage && !FARM_STAGES.includes(data.farmStage)) throw new AppError('Invalid farm stage', 400);
};
const advanceFieldStage = (field, stage) => { if (!stage) return; const next = FARM_STAGES.indexOf(stage); const current = FARM_STAGES.indexOf(field.currentCropStage); if (next > current) field.currentCropStage = stage; };
const normalizeExpenses = (expenses) => {
  if (expenses === undefined) return undefined;
  if (!Array.isArray(expenses)) throw new AppError('expenses must be an array', 400);
  return expenses.map((expense) => {
    if (expense.amount === '' || expense.amount === null || expense.amount === undefined) {
      throw new AppError('Each expense needs a category and a non-negative amount', 400);
    }
    const amount = Number(expense.amount);
    if (!expense.category || !Number.isFinite(amount) || amount < 0) throw new AppError('Each expense needs a category and a non-negative amount', 400);
    return { category: String(expense.category).trim(), description: String(expense.description || '').trim(), amount, quantity: expense.quantity === '' || expense.quantity === undefined ? undefined : Number(expense.quantity), unit: String(expense.unit || '').trim() };
  });
};
const resolveYieldFields = async (data) => {
  if (data.type === 'harvest' && (data.yieldAmount !== undefined || (data.details?.quantity !== undefined && data.details?.quantity !== ''))) {
    const rawAmount = data.yieldAmount !== undefined ? data.yieldAmount : data.details?.quantity;
    const numericAmount = Number(rawAmount);
    if (!Number.isFinite(numericAmount) || numericAmount < 0) throw new AppError('Yield must be a non-negative number', 400);
    const rawUnit = data.yieldUnit || data.details?.unit || 'kg';
    const [fromUnit, kgUnit] = await Promise.all([
      measurementUnitService.resolveUnit('mass', rawUnit),
      measurementUnitService.resolveUnit('mass', 'kg'),
    ]);
    const yieldKg = Number(measurementUnitService.convertMeasurement(numericAmount, fromUnit, kgUnit).toFixed(4));
    return { yieldAmount: numericAmount, yieldUnit: fromUnit.code, yieldKg };
  }
  if (data.yieldKg !== undefined && data.yieldKg !== '') {
    const numericKg = Number(data.yieldKg);
    if (!Number.isFinite(numericKg) || numericKg < 0) throw new AppError('Yield must be a non-negative number', 400);
    return { yieldKg: numericKg, yieldAmount: numericKg, yieldUnit: data.yieldUnit || 'kg' };
  }
  return {};
};
const activityData = (data) => {
  const expenses = normalizeExpenses(data.expenses);
  return { details: data.details || {}, expenses, totalExpense: expenses ? expenses.reduce((sum, item) => sum + item.amount, 0) : undefined };
};
const withFieldDetails = async (tasks, userId, farmId) => {
  const farms = farmId
    ? [await Farm.findOne({ user: userId, _id: farmId })].filter(Boolean)
    : await Farm.find({ user: userId });
  const fields = new Map(farms.flatMap((farm) => farm.fields || []).map((field) => [String(field._id), field]));
  return tasks.map((task) => { const item = task.toObject ? task.toObject() : task; return { ...item, field: fields.get(String(item.field)) || item.field }; });
};

const createTaskService = async (data, userId, farmId) => {
  validateActivity(data);
  const farm = await getOwnedFarm(farmId || data.farm, userId);
  if (!farm.fields.id(data.field)) throw new AppError('Field not found in the selected farm', 404);
  const field = farm.fields.id(data.field); advanceFieldStage(field, data.farmStage);
  const structured = activityData(data);
  const yieldFields = await resolveYieldFields(data);
  const task = new Task({ user: userId, farm: farm._id, type: data.type, field: data.field, date: data.date, notes: data.notes || '', yieldKg: data.yieldKg, farmStage: data.farmStage, wateringMethod: data.wateringMethod, waterQuantity: data.waterQuantity, duration: data.duration, resourcesUsed: data.resourcesUsed, expense: data.expense, imageUrl: data.imageUrl, imagePublicId: data.imagePublicId, ...structured, ...yieldFields });
  try { await farm.save(); return await task.save(); } catch (err) { throw new AppError(err.name === 'ValidationError' ? err.message : 'Unable to create activity', 400); }
};

const getTasksService = async (userId, queryLimit, farmId) => {
  let limit;
  if (queryLimit !== undefined) {
    limit = parseInt(queryLimit, 10);
    if (!Number.isInteger(limit) || limit <= 0) throw new AppError('limit must be a positive number', 400);
  }
  const farm = await getOwnedFarm(farmId, userId);
  const query = Task.find({ user: userId, farm: farm._id }).sort({ date: -1 }).populate('field', 'fieldName mainCrops');
  if (limit) query.limit(limit);
  const tasks = await query;
  return { tasks: await withFieldDetails(tasks, userId, farm._id), limitUsed: limit || tasks.length };
};

const getTaskByIdService = async (taskId, userId) => {
  const task = await Task.findOne({ _id: taskId, user: userId }).populate('field', 'fieldName mainCrops');
  if (!task) throw new AppError('Activity not found', 404);
  const [withDetails] = await withFieldDetails([task], userId);
  return withDetails;
};

const updateTaskService = async (taskId, data, userId, farmId) => {
  const task = await Task.findOne({ _id: taskId, user: userId, ...(farmId ? { farm: farmId } : {}) });
  if (!task) throw new AppError('Activity not found', 404);
  const effectiveFarmId = farmId || task.farm;
  if (data.field) { const farm = await getOwnedFarm(effectiveFarmId, userId); if (!farm.fields.id(data.field)) throw new AppError('Field not found in the selected farm', 404); }
  const updateFarm = await getOwnedFarm(effectiveFarmId, userId); const updateField = updateFarm.fields.id(data.field || task.field); advanceFieldStage(updateField, data.farmStage); await updateFarm.save();
  ['type', 'field', 'date', 'notes', 'yieldKg', 'farmStage', 'wateringMethod', 'waterQuantity', 'duration', 'resourcesUsed', 'expense', 'imageUrl', 'imagePublicId'].forEach((key) => { if (data[key] !== undefined) task[key] = data[key]; });
  const structured = activityData(data);
  if (structured.details !== undefined) task.details = structured.details;
  if (structured.expenses !== undefined) { task.expenses = structured.expenses; task.totalExpense = structured.totalExpense; }
  const yieldFields = await resolveYieldFields({ ...task.toObject(), ...data });
  Object.assign(task, yieldFields);
  validateActivity(task);
  try { return await task.save(); } catch (err) { throw new AppError(err.name === 'ValidationError' ? err.message : 'Unable to update activity', 400); }
};

const deleteTaskService = async (taskId, userId) => {
  const task = await Task.findOneAndDelete({ _id: taskId, user: userId });
  if (!task) throw new AppError('Activity not found', 404);
  return task;
};

const setDashboardLimitService = async (limit, userId) => {
  const parsed = parseInt(limit, 10);
  if (!Number.isInteger(parsed) || parsed <= 0) throw new AppError('limit must be a positive number', 400);
  const user = await Users.findByIdAndUpdate(userId, { dashboardTaskLimit: parsed }, { new: true });
  if (!user) throw new AppError('User not found', 404);
  return user.dashboardTaskLimit;
};

const getAllTasksForExportService = async (userId) => withFieldDetails(await Task.find({ user: userId }).sort({ date: -1 }), userId);

module.exports = { createTaskService, getTasksService, getTaskByIdService, updateTaskService, deleteTaskService, setDashboardLimitService, getAllTasksForExportService };
