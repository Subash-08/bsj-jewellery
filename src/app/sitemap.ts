import type { MetadataRoute } from 'next';
import type { Product } from '@/types/shopify/product';
import { SITE } from '@/lib/seo.config';
import { getProducts } from '@/lib/shopify/client';
import { getProductUrl, getPrimaryCollectionHandle } from '@/lib/routes';
import { getPublishedPosts } from '@/lib/blog';
import { categoryToSlug } from '@/types/blog';

export const revalidate = 3600;

function modified(value?: string) {
    return value && Number.isFinite(Date.parse(value)) ? { lastModified: value } : {};
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const paths = [
        '', '/silver-jewellery', '/silver-jewellery/anklets', '/silver-jewellery/bracelets',
        '/silver-jewellery/chains', '/silver-jewellery/pendants', '/silver-jewellery/rings',
        '/about', '/contact', '/size-guide', '/privacy-policy', '/terms-of-service',
        '/shipping-policy', '/return-refund-policy', '/daily-wear-silver-jewellery',
        '/temple-silver-jewellery', '/silver-gifts-for-women', '/silver-jewellery-under-1500',
        '/silver-jewellery/anklets/bridal-kolusu', '/silver-jewellery/rings/under-2000',
        '/silver-jewellery/rings/heart-rings', '/silver-jewellery/bracelets/gifting',
        '/silver-jewellery/chains/mens-chains', '/silver-jewellery/pendants/religious',
    ];
    // Omit lastModified where a reliable content timestamp is unavailable.
    const pages: MetadataRoute.Sitemap = paths.map(path => ({ url: `${SITE.domain}${path}`, changeFrequency: 'weekly', priority: path ? 0.7 : 1 }));
    try {
        const products: Product[] = [];
        const cursors = new Set<string>();
        let after: string | undefined;
        while (true) {
            const result = await getProducts({ after });
            products.push(...result.products);
            const next = result.pageInfo.endCursor;
            if (!result.pageInfo.hasNextPage || !next || cursors.has(next)) break;
            cursors.add(next);
            after = next;
        }
        pages.push(...products.map(product => ({
            url: `${SITE.domain}${getProductUrl(product.handle, getPrimaryCollectionHandle(product))}`,
            ...modified(product.updatedAt), changeFrequency: 'weekly' as const, priority: 0.8,
        })));
    } catch (error) {
        console.error('[sitemap] Unable to load Shopify products', error instanceof Error ? error.message : 'Unknown error');
    }
    try {
        const posts = getPublishedPosts();
        pages.push({ url: `${SITE.domain}/blog`, changeFrequency: 'weekly', priority: 0.7 });
        for (const post of posts) pages.push({ url: `${SITE.domain}/blog/${post.slug}`, ...modified(post.dateModified), changeFrequency: 'monthly', priority: 0.6 });
        for (const category of new Set(posts.map(post => post.category))) pages.push({ url: `${SITE.domain}/blog/category/${categoryToSlug(category)}`, changeFrequency: 'weekly', priority: 0.5 });
    } catch (error) {
        console.error('[sitemap] Unable to load published articles', error instanceof Error ? error.message : 'Unknown error');
    }
    return Array.from(new Map(pages.map(page => [page.url, page])).values());
}
