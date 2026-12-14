import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

process.env.SUPABASE_URL = 'https://example.supabase.co';
process.env.SUPABASE_SERVICE_ROLE_KEY = 'server-test-key';
const { uploadImage, deleteImage } = await import('../libs/storage-files.js');

test('uploads an image to Supabase Storage and deletes only its own URLs', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'pinterest-storage-test-'));
  const file = join(directory, 'image.png');
  const originalFetch = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (url, options) => {
    calls.push({ url: String(url), options });
    return { ok: true, status: 200 };
  };

  try {
    await writeFile(file, Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 0]));
    const { secure_url: url } = await uploadImage(file);
    assert.match(url, /^https:\/\/example\.supabase\.co\/storage\/v1\/object\/public\/pinterest-clon\/[a-f0-9-]+\.png$/);
    assert.equal(calls[0].options.method, 'POST');
    assert.equal(calls[0].options.headers.Authorization, 'Bearer server-test-key');
    assert.equal(calls[0].options.headers['Content-Type'], 'image/png');

    await deleteImage('https://picsum.photos/seed/example/700/900');
    assert.equal(calls.length, 1);
    await deleteImage(url);
    assert.equal(calls[1].options.method, 'DELETE');
    assert.equal(calls[1].url, calls[0].url);
  } finally {
    globalThis.fetch = originalFetch;
    await rm(directory, { recursive: true, force: true });
  }
});
