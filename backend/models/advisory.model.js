const mongoose = require('mongoose');
const Farm = require('./farm.model.js');

const imageValidator = {
  validator: (value) => /^(https:\/\/|\/uploads\/)/i.test(value),
  message: 'Images must use https:// or /uploads/',
};

// Same normalisation the existing data already uses: "Loamy Silt" -> "loamysilt"
const toKey = (v) => String(v || '').toLowerCase().replace(/[^a-z0-9]/g, '');

const advisorySchema = new mongoose.Schema({
  // ---- flat advisory fields (Crop Care / Pest Indicators / Fertiliser Tips) ----
  title: { type: String, required: true, trim: true },
  category: { type: String, enum: ['Crop Care', 'Pest Indicators', 'Fertiliser Tips'], required: true, index: true },
  crops: { type: [String], required: true, validate: { validator: (items) => items.length > 0 } },
  soils: { type: [String], required: true, validate: { validator: (items) => items.length > 0 } },
  content: { type: String, required: true, trim: true },
  images: { type: [String], default: [], validate: { validator: (items) => items.every(imageValidator.validator), message: imageValidator.message } },

  // ---- primary crop/soil, derived automatically from crops[0] / soils[0] ----
  cropName: { type: String, trim: true },
  cropKey: { type: String, index: true },
  soilType: { type: String, trim: true },
  soilKey: { type: String, index: true },

  status: { type: String, enum: ['draft', 'published'], default: 'draft', index: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Users', required: true },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Users', required: true },

  // ---- legacy crop-guide sections: now OPTIONAL so flat advisories can be saved ----
  overview: {
    title: String, sowingWindow: String, optimalPh: String,
    temperatureRange: { min: String, max: String, optimal: String },
    waterRequirement: String, summary: String,
    coverImage: { type: String, validate: imageValidator },
  },
  soilGuidance: { moistureRetention: String, aeration: String, nutrientManagement: String, fertilizerBuffer: String, drainageTip: String },
  stages: [{
    stageName: { type: String, enum: Farm.CROP_STAGES, required: true },
    title: { type: String, required: true }, description: { type: String, required: true },
    imageUrl: { type: String, required: true, validate: imageValidator }, imageCaption: String,
    metrics: [{ label: String, value: String, unit: String, note: String, iconType: String }],
    keyPractices: [String],
    pestDiseaseWatch: { name: String, symptoms: String, prevention: String,
      imageUrl: { type: String, validate: { validator: (value) => !value || imageValidator.validator(value) } } },
  }],
  microclimateRisks: [{ riskType: String, title: String, severity: String, expectedWindow: String, temperatureCondition: String, description: String,
    actions: [{ title: String, tag: String, body: String, iconType: String }] }],
}, { timestamps: true });

// NOT unique: many advisories may exist for the same crop and soil.
advisorySchema.index({ status: 1, category: 1, cropKey: 1, soilKey: 1 });
advisorySchema.index({ title: 1, category: 1 });

advisorySchema.pre('validate', function () {
  if (this.crops && this.crops.length) { this.cropName = this.crops[0]; this.cropKey = toKey(this.crops[0]); }
  if (this.soils && this.soils.length) { this.soilType = this.soils[0]; this.soilKey = toKey(this.soils[0]); }
  const names = this.stages.map((stage) => stage.stageName);
  if (new Set(names).size !== names.length) throw new Error('Duplicate stage names are not allowed');
});

module.exports = mongoose.model('Advisory', advisorySchema);
module.exports.toKey = toKey;