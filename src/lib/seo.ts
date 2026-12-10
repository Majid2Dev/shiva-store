export const siteUrl = new URL(process.env.SITE_URL || 'https://leeo.ir');
export const publicUrl = (path: string) => new URL(path, siteUrl).href;
