import { generateSeo } from '@/lib/seo/metadata';
import type { Metadata } from 'next';
import { getPolicy } from '@/lib/shopify/policies';
import PolicyLayout from '@/components/policies/PolicyLayout';

export async function generateMetadata(): Promise<Metadata> {
  return generateSeo({"title": "Privacy Policy", "description": "Learn how Bakya handles personal information, order details and website data. Read our privacy policy and find contact details for privacy questions.", "path": "/privacy-policy"});
}

export default async function PrivacyPolicyPage() {
  const policy = await getPolicy('privacyPolicy');

  return <PolicyLayout policy={policy} policyName="Privacy Policy" />;
}
