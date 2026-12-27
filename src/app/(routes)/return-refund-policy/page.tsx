import { generateSeo } from '@/lib/seo/metadata';
import type { Metadata } from 'next';
import { getPolicy } from '@/lib/shopify/policies';
import PolicyLayout from '@/components/policies/PolicyLayout';

export async function generateMetadata(): Promise<Metadata> {
  return generateSeo({"title": "Return & Refund Policy", "description": "Read Bakya’s return and refund policy for eligibility, how to report an issue and the steps to request a return or refund.", "path": "/return-refund-policy"});
}

export default async function RefundPolicyPage() {
  const policy = await getPolicy('refundPolicy');

  return <PolicyLayout policy={policy} policyName="Refund Policy" />;
}
