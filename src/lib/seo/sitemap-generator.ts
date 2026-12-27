import sitemap from '@/app/sitemap';

/** Compatibility entry point; all sitemap consumers share canonical URL generation. */
export async function getSitemapData() { return sitemap(); }
