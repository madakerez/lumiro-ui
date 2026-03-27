/** Total number of demo avatar photos available (avatar-01.jpg through avatar-50.jpg). */
export const AVATAR_COUNT = 50;

/** Returns the asset path for a demo avatar by index (1-50). */
export function getAvatarUrl(index: number): string {
  const clamped = Math.max(1, Math.min(index, AVATAR_COUNT));
  const padded = String(clamped).padStart(2, '0');
  return `assets/avatars/avatar-${padded}.jpg`;
}

/** Returns a deterministic avatar URL based on a string seed (e.g. user ID or email). */
export function getAvatarUrlFromSeed(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  }
  const index = (Math.abs(hash) % AVATAR_COUNT) + 1;
  return getAvatarUrl(index);
}
