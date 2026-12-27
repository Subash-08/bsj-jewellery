import { getProductByHandle } from '@/lib/shopify/client';
import { notFound, permanentRedirect } from 'next/navigation';
import { getPrimaryCollectionHandle, getProductUrl } from '@/lib/routes';

export default async function LegacyProductPage({ params }: { params: Promise<{ handle: string }> }) {
    const { handle } = await params;
    const product = await getProductByHandle(handle);
    if (!product) notFound();
    permanentRedirect(getProductUrl(product.handle, getPrimaryCollectionHandle(product)));
}
