import { notFound, permanentRedirect } from 'next/navigation';
const policies: Record<string, string> = { 'privacy-policy': '/privacy-policy', 'terms-of-service': '/terms-of-service', 'shipping-policy': '/shipping-policy', 'refund-policy': '/return-refund-policy', 'return-refund-policy': '/return-refund-policy' };
export default async function LegalAliasPage({ params }: { params: Promise<{ handle: string }> }) {
    const { handle } = await params;
    const target = policies[handle];
    if (!target) notFound();
    permanentRedirect(target);
}
