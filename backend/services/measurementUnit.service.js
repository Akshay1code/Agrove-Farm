const mongoose = require('mongoose');
const MeasurementUnit = require('../models/measurementUnit.model');
const AppError = require('../utils/AppError');

const DEFAULT_UNITS = [
  // Area (baseUnit: hectares; 1 acre = 0.404686 ha, 1 ha = 2.47105 acres, 1 m^2 = 0.0001 ha)
  { category: 'area', code: 'hectares', name: 'Hectares', symbol: 'ha', baseUnit: 'hectares', toBaseFactor: 1, isDefault: true, sortOrder: 1 },
  { category: 'area', code: 'acres', name: 'Acres', symbol: 'ac', baseUnit: 'hectares', toBaseFactor: 0.404686, isDefault: false, sortOrder: 2 },
  { category: 'area', code: 'square_metres', name: 'Square Metres', symbol: 'm²', baseUnit: 'hectares', toBaseFactor: 0.0001, isDefault: false, sortOrder: 3 },

  // Mass (baseUnit: kg)
  { category: 'mass', code: 'kg', name: 'Kilogram', symbol: 'kg', baseUnit: 'kg', toBaseFactor: 1, isDefault: true, sortOrder: 1 },
  { category: 'mass', code: 'g', name: 'Gram', symbol: 'g', baseUnit: 'kg', toBaseFactor: 0.001, isDefault: false, sortOrder: 2 },
  { category: 'mass', code: 'tonnes', name: 'Tonne', symbol: 't', baseUnit: 'kg', toBaseFactor: 1000, isDefault: false, sortOrder: 3 },
  { category: 'mass', code: 'quintal', name: 'Quintal', symbol: 'q', baseUnit: 'kg', toBaseFactor: 100, isDefault: false, sortOrder: 4 },

  // Volume (baseUnit: litres)
  { category: 'volume', code: 'litres', name: 'Litre', symbol: 'L', baseUnit: 'litres', toBaseFactor: 1, isDefault: true, sortOrder: 1 },
  { category: 'volume', code: 'ml', name: 'Millilitre', symbol: 'mL', baseUnit: 'litres', toBaseFactor: 0.001, isDefault: false, sortOrder: 2 },
  { category: 'volume', code: 'm3', name: 'Cubic Metre', symbol: 'm³', baseUnit: 'litres', toBaseFactor: 1000, isDefault: false, sortOrder: 3 },

  // Length (baseUnit: m)
  { category: 'length', code: 'm', name: 'Metre', symbol: 'm', baseUnit: 'm', toBaseFactor: 1, isDefault: true, sortOrder: 1 },
  { category: 'length', code: 'cm', name: 'Centimetre', symbol: 'cm', baseUnit: 'm', toBaseFactor: 0.01, isDefault: false, sortOrder: 2 },
  { category: 'length', code: 'km', name: 'Kilometre', symbol: 'km', baseUnit: 'm', toBaseFactor: 1000, isDefault: false, sortOrder: 3 },

  // Yield (baseUnit: kg_per_hectare)
  { category: 'yield', code: 'kg_per_hectare', name: 'Kilogram per Hectare', symbol: 'kg/ha', baseUnit: 'kg_per_hectare', toBaseFactor: 1, isDefault: true, sortOrder: 1 },
  { category: 'yield', code: 'kg_per_acre', name: 'Kilogram per Acre', symbol: 'kg/ac', baseUnit: 'kg_per_hectare', toBaseFactor: 2.47105, isDefault: false, sortOrder: 2 },
  { category: 'yield', code: 'tonnes_per_hectare', name: 'Tonne per Hectare', symbol: 't/ha', baseUnit: 'kg_per_hectare', toBaseFactor: 1000, isDefault: false, sortOrder: 3 },
];

const ensureDefaultUnits = async () => {
  if (mongoose.connection.readyState !== 1) return;
  const count = await MeasurementUnit.countDocuments();
  if (count === 0) {
    await MeasurementUnit.insertMany(DEFAULT_UNITS);
  }
};

const getActiveUnits = async (category) => {
  if (mongoose.connection.readyState !== 1) {
    return category ? DEFAULT_UNITS.filter((u) => u.category === category) : DEFAULT_UNITS;
  }
  await ensureDefaultUnits();
  const filter = { isActive: true, ...(category ? { category } : {}) };
  return MeasurementUnit.find(filter).sort({ category: 1, sortOrder: 1, name: 1 }).lean();
};

const getUnitsGrouped = async (category) => {
  if (category && !MeasurementUnit.UNIT_CATEGORIES.includes(category)) {
    throw new AppError('Invalid measurement category', 400);
  }
  const units = await getActiveUnits(category);
  const grouped = units.reduce((acc, unit) => {
    if (!acc[unit.category]) acc[unit.category] = [];
    acc[unit.category].push(unit);
    return acc;
  }, {});
  return { units, grouped };
};

const resolveUnit = async (category, code) => {
  const units = await getActiveUnits(category);
  if (!units.length) throw new AppError(`No active units configured for ${category}`, 500);
  if (!code) {
    return units.find((u) => u.isDefault) || units[0];
  }
  const normalized = String(code).trim();
  const match = units.find((u) => u.code === normalized || u.name.toLowerCase() === normalized.toLowerCase());
  if (!match) {
    throw new AppError(`Unsupported ${category} unit: ${code}`, 400);
  }
  return match;
};

const convertMeasurement = (value, fromUnit, toUnit) => {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return 0;
  if (!fromUnit || !toUnit || fromUnit.code === toUnit.code) return numeric;
  const baseValue = numeric * Number(fromUnit.toBaseFactor);
  return baseValue / Number(toUnit.toBaseFactor);
};

module.exports = {
  DEFAULT_UNITS,
  ensureDefaultUnits,
  getActiveUnits,
  getUnitsGrouped,
  resolveUnit,
  convertMeasurement,
};
