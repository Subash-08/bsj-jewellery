import { permanentRedirect } from 'next/navigation';
import { getCollectionUrl } from '@/lib/routes';
export default async function ShopCategoryPage({ params }: { params: Promise<{ category: string }> }) {
    const { category } = await params;
    permanentRedirect(getCollectionUrl(category));
}
