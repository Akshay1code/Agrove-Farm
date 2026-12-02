const mongoose = require('mongoose');

const UNIT_CATEGORIES = ['area', 'mass', 'volume', 'length', 'yield'];

const measurementUnitSchema = new mongoose.Schema({
  category: {
    type: String,
    enum: UNIT_CATEGORIES,
    required: true,
    index: true,
  },
  code: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  symbol: {
    type: String,
    required: true,
    trim: true,
  },
  baseUnit: {
    type: String,
    required: true,
    trim: true,
  },
  toBaseFactor: {
    type: Number,
    required: true,
    min: 1e-9,
  },
  isDefault: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
    default: true,
    index: true,
  },
  sortOrder: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

const MeasurementUnit = mongoose.model('MeasurementUnit', measurementUnitSchema);
MeasurementUnit.UNIT_CATEGORIES = UNIT_CATEGORIES;

module.exports = MeasurementUnit;
