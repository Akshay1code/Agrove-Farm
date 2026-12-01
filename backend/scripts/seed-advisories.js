require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Advisory = require('../models/advisory.model.js');
const Users = require('../models/users.model.js');

const arg = (name, fallback) => { const index = process.argv.indexOf(`--${name}`); return index >= 0 ? process.argv[index + 1] : fallback; };
const has = (name) => process.argv.includes(`--${name}`);

(async () => {
  const file = arg('file'); const adminEmail = arg('admin'); const status = arg('status', 'draft');
  if (!file || !adminEmail) throw new Error('Required: --file <json> --admin <admin email>');
  if (!['draft', 'published'].includes(status)) throw new Error('--status must be draft or published');
  const records = JSON.parse(fs.readFileSync(path.resolve(file), 'utf8'));
  if (!Array.isArray(records)) throw new Error('File must contain a JSON array');
  await mongoose.connect(process.env.MONGO_URI, { dbName: process.env.MONGO_DB_NAME || 'agrove-farm' });
  const admin = await Users.findOne({ email: adminEmail, role: 'admin' });
  if (!admin) throw new Error(`No admin user with email ${adminEmail}`);
  const existing = new Set((await Advisory.find({}, 'title category').lean()).map((item) => `${item.category}|${item.title}`.toLowerCase()));
  const docs = []; const skipped = []; const invalid = [];
  for (const [index, record] of records.entries()) {
    if (existing.has(`${record.category}|${record.title}`.toLowerCase())) { skipped.push(record.title); continue; }
    const doc = new Advisory({ title: record.title, category: record.category, crops: record.crops, soils: record.soils, content: record.content, images: record.images || [], status, createdBy: admin._id, updatedBy: admin._id });
    try { await doc.validate(); docs.push(doc); } catch (error) { invalid.push({ index, title: record.title, error: error.message }); }
  }
  console.log(`Records: ${records.length} | Insert: ${docs.length} | Skipped: ${skipped.length} | Invalid: ${invalid.length}`);
  invalid.slice(0, 10).forEach((item) => console.log('INVALID', item.index, item.title, '-', item.error));
  if (!has('apply')) console.log('Dry run only. Add --apply to write to MongoDB.');
  else if (invalid.length) console.log('Not applying because invalid records were found.');
  else { const inserted = await Advisory.insertMany(docs, { ordered: false }); console.log(`Inserted ${inserted.length} advisories as ${status}.`); }
  await mongoose.disconnect();
})().catch(async (error) => { console.error(error.message); try { await mongoose.disconnect(); } catch {} process.exit(1); });
