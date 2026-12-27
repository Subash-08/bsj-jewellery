import type { Metadata } from 'next';
import { SITE } from '@/lib/seo.config';

export function cleanSeoText(value: string): string {
    return value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

export function seoDescription(value: string, maxLength = 160): string {
    const text = cleanSeoText(value);
    if (text.length <= maxLength) return text;
    const slice = text.slice(0, maxLength - 1);
    const boundary = slice.lastIndexOf(' ');
    return `${slice.slice(0, boundary > 0 ? boundary : slice.length).replace(/[.,;:\s]+$/, '')}…`;
}

export function seoTitle(value: string): string {
    const title = cleanSeoText(value).replace(/\s*[|—–-]\s*Bakya(?:\s+(?:Silver Jewellery|by Bagyalakshmi Jewellers))?\s*$/i, '').trim();
    if (!title) return SITE.name;
    return /\bBakya\b/i.test(title) ? title : `${title} | Bakya`;
}

type Props = {
    title: string;
    description: string;
    image?: string;
    imageAlt?: string;
    path?: string;
    type?: 'website' | 'article' | 'product';
    noindex?: boolean;
};

/** Explicit nested social metadata prevents Next.js from dropping inherited images. */
export function generateSeo({ title, description, image = '/og-default.jpg', imageAlt, path, type = 'website', noindex = false }: Props): Metadata {
    const pageTitle = seoTitle(title);
    const summary = seoDescription(description);
    const url = path ? new URL(path, SITE.domain).href : undefined;
    let imageUrl = `${SITE.domain}/og-default.jpg`;
    try {
        const candidate = new URL(image || '/og-default.jpg', SITE.domain);
        if (['https:', 'http:'].includes(candidate.protocol)) imageUrl = candidate.href;
    } catch { /* Invalid editor-supplied URLs use the working default image. */ }
    return {
        title: { absolute: pageTitle },
        description: summary,
        ...(url ? { alternates: { canonical: url } } : {}),
        robots: noindex ? { index: false, follow: true, googleBot: { index: false, follow: true } } : { index: true, follow: true, 'max-image-preview': 'large' },
        openGraph: {
            type: type === 'product' ? 'website' : type,
            locale: 'en_IN', siteName: SITE.name,
            title: pageTitle, description: summary,
            ...(url ? { url } : {}),
            images: [{ url: imageUrl, alt: imageAlt || pageTitle }],
        },
        twitter: { card: 'summary_large_image', title: pageTitle, description: summary, images: [imageUrl] },
    };
}
