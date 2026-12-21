/**
 * แปลง path ของ asset (ใน public/) ให้ต่อกับ import.meta.env.BASE_URL
 * รองรับทั้ง relative path, absolute path ที่ขึ้นต้นด้วย '/', และ URL เต็ม
 */
export const resolveAssetUrl = (path?: string): string | undefined => {
  if (!path) return undefined;
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
};

export default resolveAssetUrl;
