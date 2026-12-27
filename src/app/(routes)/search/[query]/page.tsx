import { permanentRedirect } from 'next/navigation';
import { getSearchUrl } from '@/lib/routes';
export default async function SearchAliasPage({ params }: { params: Promise<{ query: string }> }) {
    const { query } = await params;
    permanentRedirect(getSearchUrl(query));
}
