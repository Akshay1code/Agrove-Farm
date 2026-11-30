const templates = require('../data/advisoryTemplates.json');
const riskRank = { low: 0, moderate: 1, high: 2, severe: 3 };
const generate = (matches) => { if (!matches.length) return [{ id: 'normal-weather', ...templates.normal }]; const seen = new Set(); return matches.filter((rule) => { const key = `${rule.title}:${rule.actions.join('|')}`; if (seen.has(key)) return false; seen.add(key); return true; }).map((rule) => ({ id: rule.id, category: rule.category, title: rule.title, severity: rule.severity, impact: rule.impact, actions: rule.actions })); };
const overallRisk = (advisories) => advisories.reduce((level, item) => riskRank[item.severity] > riskRank[level] ? item.severity : level, 'low');
module.exports = { generate, overallRisk };
