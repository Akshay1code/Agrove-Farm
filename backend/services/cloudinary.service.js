const crypto = require('crypto');

const config = () => ({ cloudName: process.env.CLOUDINARY_CLOUD_NAME, apiKey: process.env.CLOUDINARY_API_KEY, apiSecret: process.env.CLOUDINARY_API_SECRET });
const uploadImage = async (buffer, { folder = 'agrove/farms', filename = 'image' } = {}) => {
  const { cloudName, apiKey, apiSecret } = config();
  if (!cloudName || !apiKey || !apiSecret) throw new Error('Cloudinary is not configured');
  const timestamp = Math.floor(Date.now() / 1000); const signature = crypto.createHash('sha1').update(`folder=${folder}&public_id=${filename}&timestamp=${timestamp}${apiSecret}`).digest('hex');
  const form = new FormData(); form.append('file', new Blob([buffer])); form.append('api_key', apiKey); form.append('timestamp', String(timestamp)); form.append('folder', folder); form.append('public_id', filename); form.append('signature', signature);
  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, { method: 'POST', body: form }); const data = await response.json(); if (!response.ok) throw new Error(data.error?.message || 'Cloudinary upload failed'); return { url: data.secure_url, publicId: data.public_id, resourceType: data.resource_type };
};
const deleteImage = async (publicId) => { const { cloudName, apiKey, apiSecret } = config(); if (!publicId || !cloudName || !apiKey || !apiSecret) return; const timestamp = Math.floor(Date.now() / 1000); const signature = crypto.createHash('sha1').update(`public_id=${publicId}&timestamp=${timestamp}${apiSecret}`).digest('hex'); const form = new FormData(); form.append('public_id', publicId); form.append('api_key', apiKey); form.append('timestamp', String(timestamp)); form.append('signature', signature); const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/destroy`, { method: 'POST', body: form }); if (!response.ok) throw new Error('Cloudinary delete failed'); };
module.exports = { uploadImage, deleteImage };
