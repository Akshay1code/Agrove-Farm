export function getUnitsForCategory(grouped, category) {
  return Array.isArray(grouped?.[category]) ? grouped[category] : [];
}

export function findUnit(grouped, category, code) {
  const list = getUnitsForCategory(grouped, category);
  if (!list.length) return null;
  if (!code) return list.find((u) => u.isDefault) || list[0];
  return list.find((u) => u.code === code) || list.find((u) => u.name.toLowerCase() === String(code).toLowerCase()) || null;
}

export function getDefaultUnitCode(grouped, category) {
  const list = getUnitsForCategory(grouped, category);
  const def = list.find((u) => u.isDefault) || list[0];
  return def?.code || '';
}

export function convertValue(value, fromCode, toCode, grouped, category) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return 0;
  if (!fromCode || !toCode || fromCode === toCode) return numeric;
  const fromUnit = findUnit(grouped, category, fromCode);
  const toUnit = findUnit(grouped, category, toCode);
  if (!fromUnit || !toUnit) return numeric;
  const baseValue = numeric * Number(fromUnit.toBaseFactor);
  return baseValue / Number(toUnit.toBaseFactor);
}

export function formatMeasurement(value, maximumFractionDigits = 2) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return '0';
  return Number(numeric.toFixed(maximumFractionDigits)).toString();
}
