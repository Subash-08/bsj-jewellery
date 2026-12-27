import { generateSeo } from '@/lib/seo/metadata';
import type { Metadata } from 'next';
import { getPolicy } from '@/lib/shopify/policies';
import PolicyLayout from '@/components/policies/PolicyLayout';

export async function generateMetadata(): Promise<Metadata> {
  return generateSeo({"title": "Shipping Policy", "description": "Read Bakya’s shipping policy for order processing, delivery estimates, charges, tracking and help with delivery issues.", "path": "/shipping-policy"});
}

export default async function ShippingPolicyPage() {
  const policy = await getPolicy('shippingPolicy');

  return <PolicyLayout policy={policy} policyName="Shipping Policy" />;
}
