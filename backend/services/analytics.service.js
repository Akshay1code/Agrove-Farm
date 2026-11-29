const Farm = require('../models/farm.model');
const toHectares = (area, unit) => unit === 'acres' ? area * 0.404686 : area;
const fetchByCropAreaService = async (userId) => {
  const farm = await Farm.findOne({ user: userId });
  if (!farm) return { farmName: 'My Farm', totalArea: 0, fieldCount: 0, unit: 'hectares', cropByArea: [] };
  const grouped = new Map(); let totalArea = 0;
  farm.fields.forEach((field) => {
    const area = toHectares(field.fieldArea, field.areaUnit); totalArea += area;
    const crops = field.mainCrops.length ? field.mainCrops : ['Unknown'];
    crops.forEach((crop) => grouped.set(crop, (grouped.get(crop) || 0) + area / crops.length));
  });
  const cropByArea = [...grouped.entries()].map(([name, area]) => ({ name, area: Number(area.toFixed(2)), percentage: totalArea ? Number((area / totalArea * 100).toFixed(2)) : 0 }));
  return { farmName: farm.farmName, totalArea: Number(totalArea.toFixed(2)), fieldCount: farm.fields.length, unit: 'hectares', cropByArea };
};
module.exports = { fetchByCropAreaService, toHectares };
