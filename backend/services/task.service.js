const Task = require('../models/task.model');
const Farm = require('../models/farm.model');
const Users = require('../models/users.model');
const AppError = require('../utils/AppError');

const getOwnedField = async (fieldId, userId) => {
  const farm = await Farm.findOne({ user: userId });
  const field = farm?.fields.id(fieldId);
  if (!field) throw new AppError('Field not found', 404);
  return field;
};

const validateActivity = (data) => {
  const { type, field, date } = data || {};
  if (!type || !field || !date) throw new AppError('type, field and date are required', 400);
  if (!Task.ACTIVITY_TYPES.includes(type)) throw new AppError('Invalid activity type', 400);
};
const withFieldDetails = async (tasks, userId) => {
  const farm = await Farm.findOne({ user: userId });
  const fields = new Map((farm?.fields || []).map((field) => [String(field._id), field]));
  return tasks.map((task) => { const item = task.toObject ? task.toObject() : task; return { ...item, field: fields.get(String(item.field)) || item.field }; });
};

const createTaskService = async (data, userId) => {
  validateActivity(data);
  await getOwnedField(data.field, userId);
  const task = new Task({ user: userId, type: data.type, field: data.field, date: data.date, notes: data.notes || '', yieldKg: data.yieldKg });
  try { return await task.save(); } catch (err) { throw new AppError(err.name === 'ValidationError' ? err.message : 'Unable to create activity', 400); }
};

const getTasksService = async (userId, queryLimit) => {
  let limit;
  if (queryLimit !== undefined) {
    limit = parseInt(queryLimit, 10);
    if (!Number.isInteger(limit) || limit <= 0) throw new AppError('limit must be a positive number', 400);
  }
  const query = Task.find({ user: userId }).sort({ date: -1 }).populate('field', 'fieldName mainCrops');
  if (limit) query.limit(limit);
  const tasks = await query;
  return { tasks: await withFieldDetails(tasks, userId), limitUsed: limit || tasks.length };
};

const getTaskByIdService = async (taskId, userId) => {
  const task = await Task.findOne({ _id: taskId, user: userId }).populate('field', 'fieldName mainCrops');
  if (!task) throw new AppError('Activity not found', 404);
  const [withDetails] = await withFieldDetails([task], userId);
  return withDetails;
};

const updateTaskService = async (taskId, data, userId) => {
  const task = await Task.findOne({ _id: taskId, user: userId });
  if (!task) throw new AppError('Activity not found', 404);
  if (data.field) await getOwnedField(data.field, userId);
  ['type', 'field', 'date', 'notes', 'yieldKg'].forEach((key) => { if (data[key] !== undefined) task[key] = data[key]; });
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
