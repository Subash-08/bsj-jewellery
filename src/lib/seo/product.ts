import type { Product } from '@/types/shopify/product';
import { generateSeo } from './metadata';
import { getPrimaryCollectionHandle, getProductUrl } from '@/lib/routes';

export function productFaqs(product: Product) {
    const purity = product.jewelryMetafields?.['Purity Percentage'];
    return [
        ...(purity ? [{ q: 'What purity is this product?', a: `The listed product purity is ${String(purity).replace(/%$/, '')}%. Check the material, size and weight details on this page, or contact Bakya before ordering.` }] : []),
        { q: 'What is the return policy?', a: 'Return eligibility and the process are described in our Return and Refund Policy. Review the policy before placing an order.' },
        { q: 'How long does delivery take?', a: 'Available shipping options, charges and delivery estimates are shown at checkout. Review our Shipping Policy for the current terms.' },
        { q: 'Is this product suitable for gifting?', a: 'Check the size and design before choosing a gift. Contact Bakya before purchase to confirm packaging or any special requirements.' },
    ];
}

export function productMetadata(product: Product) {
    return generateSeo({
        title: product.seo?.title?.trim() || product.title,
        description: product.seo?.description?.trim() || product.description?.trim()
            || `Explore ${product.title} at Bakya. Check available sizes, material, product details and current pricing before ordering online.`,
        type: 'product',
        path: getProductUrl(product.handle, getPrimaryCollectionHandle(product)),
        image: product.images?.[0]?.url || product.featuredImage?.url || '/og-default.jpg',
        imageAlt: product.images?.[0]?.altText || product.title,
    });
}
