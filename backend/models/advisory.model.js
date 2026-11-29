const mongoose = require('mongoose');
const Farm = require('./farm.model.js');
const imageValidator = { validator: (value) => /^(https:\/\/|\/uploads\/)/i.test(value), message: 'Images must use https:// or /uploads/' };
const advisorySchema = new mongoose.Schema({
  cropName: { type: String, required: true, trim: true }, cropKey: { type: String, required: true, index: true }, soilType: { type: String, required: true, trim: true }, soilKey: { type: String, required: true, index: true },
  status: { type: String, enum: ['draft', 'published'], default: 'draft' }, createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Users', required: true }, updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Users', required: true },
  overview: { title: { type: String, required: true }, sowingWindow: { type: String, required: true }, optimalPh: { type: String, required: true }, temperatureRange: { min: String, max: String, optimal: String }, waterRequirement: { type: String, required: true }, summary: { type: String, required: true }, coverImage: { type: String, required: true, validate: imageValidator } },
  soilGuidance: { moistureRetention: { type: String, required: true }, aeration: { type: String, required: true }, nutrientManagement: { type: String, required: true }, fertilizerBuffer: { type: String, required: true }, drainageTip: { type: String, required: true } },
  stages: [{ stageName: { type: String, enum: Farm.CROP_STAGES, required: true }, title: { type: String, required: true }, description: { type: String, required: true }, imageUrl: { type: String, required: true, validate: imageValidator }, imageCaption: String, metrics: [{ label: String, value: String, unit: String, note: String, iconType: String }], keyPractices: [String], pestDiseaseWatch: { name: String, symptoms: String, prevention: String, imageUrl: { type: String, validate: { validator: (value) => !value || imageValidator.validator(value) } } } }],
  microclimateRisks: [{ riskType: String, title: String, severity: String, expectedWindow: String, temperatureCondition: String, description: String, actions: [{ title: String, tag: String, body: String, iconType: String }] }]
}, { timestamps: true });
advisorySchema.index({ cropKey: 1, soilKey: 1 }, { unique: true });
advisorySchema.pre('validate', function(next) { const names = this.stages.map((stage) => stage.stageName); if (new Set(names).size !== names.length) return next(new Error('Duplicate stage names are not allowed')); next(); });
module.exports = mongoose.model('Advisory', advisorySchema);
