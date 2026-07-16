import { readFileSync, existsSync, readdirSync, statSync } from 'fs';
import { join, relative } from 'path';

function loadEnv() {
  const envPath = join(process.cwd(), '.env.local');
  if (!existsSync(envPath)) {
    throw new Error('.env.local not found');
  }

  return Object.fromEntries(
    readFileSync(envPath, 'utf8')
      .split('\n')
      .filter((line) => line && !line.startsWith('#'))
      .map((line) => line.split('='))
      .map(([key, ...value]) => [key.trim(), value.join('=').trim()])
  );
}

function sanitizeRemotePath(path) {
  return path
    .replace(/\u202f/g, ' ')
    .split('/')
    .map((segment) => segment.replace(/\s+/g, ' ').trim())
    .join('/');
}

function getContentType(filePath) {
  const ext = filePath.toLowerCase().split('.').pop();
  if (ext === 'jpg' || ext === 'jpeg') return 'image/jpeg';
  if (ext === 'png') return 'image/png';
  if (ext === 'webp') return 'image/webp';
  return 'application/octet-stream';
}

function walkImages(dir, baseDir = dir) {
  const files = [];

  for (const entry of readdirSync(dir)) {
    if (entry === '.DS_Store') continue;

    const fullPath = join(dir, entry);
    const stats = statSync(fullPath);

    if (stats.isDirectory()) {
      files.push(...walkImages(fullPath, baseDir));
      continue;
    }

    if (!/\.(jpe?g|png|webp)$/i.test(entry)) continue;

    files.push({
      local: fullPath,
      remote: relative(baseDir, fullPath).split('\\').join('/'),
      contentType: getContentType(entry),
    });
  }

  return files;
}

async function createBucket(baseUrl, apiKey, bucket) {
  const response = await fetch(`${baseUrl}/storage/v1/bucket`, {
    method: 'POST',
    headers: {
      apikey: apiKey,
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      id: bucket,
      name: bucket,
      public: true,
      file_size_limit: 10485760,
      allowed_mime_types: ['image/jpeg', 'image/png', 'image/webp'],
    }),
  });

  if (response.ok) {
    console.log(`✓ Created bucket: ${bucket}`);
    return;
  }

  const message = await response.text();
  if (message.includes('already exists') || response.status === 409) {
    console.log(`✓ Bucket already exists: ${bucket}`);
    return;
  }

  console.warn(`Could not create bucket automatically (${response.status}): ${message}`);
  console.warn('Run supabase/storage.sql in the Supabase SQL Editor, then retry.');
}

async function uploadFile(baseUrl, apiKey, bucket, localPath, remotePath, contentType) {
  const body = readFileSync(localPath);
  const encodedRemotePath = remotePath.split('/').map(encodeURIComponent).join('/');

  const response = await fetch(
    `${baseUrl}/storage/v1/object/${bucket}/${encodedRemotePath}`,
    {
      method: 'POST',
      headers: {
        apikey: apiKey,
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': contentType,
        'x-upsert': 'true',
      },
      body,
    }
  );

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`Upload failed for ${remotePath} (${response.status}): ${message}`);
  }

  return `${baseUrl}/storage/v1/object/public/${bucket}/${encodedRemotePath}`;
}

async function main() {
  const env = loadEnv();
  const baseUrl = env.NEXT_PUBLIC_SUPABASE_URL.replace(/\/rest\/v1\/?$/, '').replace(/\/$/, '');
  const apiKey = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const bucket = env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET || 'nomi-towns';
  const storagePrefix = env.NEXT_PUBLIC_SUPABASE_STORAGE_PREFIX || 'westfield';
  const imagesDir = join(process.cwd(), 'images');

  if (!baseUrl || !apiKey) {
    throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local');
  }

  if (!existsSync(imagesDir)) {
    throw new Error('Missing images/ directory');
  }

  const uploads = walkImages(imagesDir);

  if (uploads.length === 0) {
    throw new Error('No images found in images/');
  }

  console.log(`Uploading ${uploads.length} files to bucket: ${bucket}/${storagePrefix}/`);

  for (const file of uploads) {
    const remotePath = sanitizeRemotePath(`${storagePrefix}/${file.remote}`);
    const publicUrl = await uploadFile(
      baseUrl,
      apiKey,
      bucket,
      file.local,
      remotePath,
      file.contentType
    );
    console.log(`✓ ${remotePath}`);
    console.log(`  ${publicUrl}`);
  }

  console.log('\nAll images uploaded successfully.');
}

main().catch((error) => {
  console.error('\nUpload failed.');
  console.error(error.message);
  console.error('\nIf the bucket does not exist yet, run supabase/storage.sql in the Supabase SQL Editor first.');
  process.exit(1);
});
