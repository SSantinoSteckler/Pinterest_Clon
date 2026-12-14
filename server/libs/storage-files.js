import { readFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } from '../config.js';

const bucket = 'pinterest-clon';
const maxBytes = 4 * 1024 * 1024;

const getConfig = () => {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error('Supabase Storage is not configured');
  }
  return {
    base: SUPABASE_URL.replace(/\/$/, ''),
    key: SUPABASE_SERVICE_ROLE_KEY,
  };
};

const detectImage = (buffer) => {
  if (buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) {
    return { extension: 'png', contentType: 'image/png' };
  }
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { extension: 'jpg', contentType: 'image/jpeg' };
  }
  throw new Error('Only PNG and JPEG images are supported');
};

export const uploadImage = async (filePath) => {
  const { base, key } = getConfig();
  const buffer = await readFile(filePath);
  if (buffer.length > maxBytes) throw new Error('Image exceeds the 4 MB upload limit');
  const { extension, contentType } = detectImage(buffer);
  const objectPath = `${randomUUID()}.${extension}`;
  const response = await fetch(`${base}/storage/v1/object/${bucket}/${objectPath}`, {
    method: 'POST',
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': contentType,
      'Cache-Control': '3600',
    },
    body: buffer,
  });
  if (!response.ok) throw new Error(`Storage upload failed (${response.status})`);
  return { secure_url: `${base}/storage/v1/object/public/${bucket}/${objectPath}` };
};

export const deleteImage = async (url) => {
  if (!url) return;
  const { base, key } = getConfig();
  const prefix = `${base}/storage/v1/object/public/${bucket}/`;
  if (!url.startsWith(prefix)) return;
  const objectPath = url.slice(prefix.length);
  if (!/^[a-f0-9-]+\.(png|jpg)$/.test(objectPath)) return;
  const response = await fetch(`${base}/storage/v1/object/${bucket}/${objectPath}`, {
    method: 'DELETE',
    headers: { apikey: key, Authorization: `Bearer ${key}` },
  });
  if (!response.ok && response.status !== 404) {
    throw new Error(`Storage deletion failed (${response.status})`);
  }
};
