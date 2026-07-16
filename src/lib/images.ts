function getSupabaseUrl() {
  const raw = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
  return raw.replace(/\/rest\/v1\/?$/, '').replace(/\/$/, '');
}

const bucket = process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET ?? 'nomi-towns';
const storagePrefix = process.env.NEXT_PUBLIC_SUPABASE_STORAGE_PREFIX ?? 'westfield';
const supabaseUrl = getSupabaseUrl();

function storagePath(path: string) {
  return `${storagePrefix}/${path}`;
}

export function getStorageUrl(path: string) {
  const normalizedPath = path.replace(/\u202f/g, ' ');
  const encodedPath = storagePath(normalizedPath).split('/').map(encodeURIComponent).join('/');
  return `${supabaseUrl}/storage/v1/object/public/${bucket}/${encodedPath}`;
}

/** Mapped to filenames in /images */
export const images = {
  /** hero image.jpg */
  hero: getStorageUrl('hero image.jpg'),
  /** front elevation.jpg */
  frontElevation: getStorageUrl('front elevation.jpg'),
  /** corner lot.png */
  cornerLot: getStorageUrl('corner lot.png'),
  /** logo for white bckground.png */
  logo: getStorageUrl('logo for white bckground.png'),
  interior: {
    /** interior/Screenshot 2026-07-08 at 2.34.00 PM.png */
    one: getStorageUrl('interior/Screenshot 2026-07-08 at 2.34.00 PM.png'),
    /** interior/Screenshot 2026-07-08 at 2.34.07 PM.png */
    two: getStorageUrl('interior/Screenshot 2026-07-08 at 2.34.07 PM.png'),
    /** interior/Screenshot 2026-07-08 at 2.34.15 PM.png */
    three: getStorageUrl('interior/Screenshot 2026-07-08 at 2.34.15 PM.png'),
    /** interior/Screenshot 2026-07-08 at 2.34.53 PM.png */
    four: getStorageUrl('interior/Screenshot 2026-07-08 at 2.34.53 PM.png'),
  },
} as const;

export const interiorGallery = [
  { src: images.interior.one, alt: 'Westfield by Great Gulf interior finish - kitchen and living area' },
  { src: images.interior.two, alt: 'Westfield by Great Gulf interior finish - primary bedroom' },
  { src: images.interior.three, alt: 'Westfield by Great Gulf interior finish - bathroom details' },
  { src: images.interior.four, alt: 'Westfield by Great Gulf interior finish - family living space' },
] as const;
