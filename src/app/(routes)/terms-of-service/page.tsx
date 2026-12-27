import { generateSeo } from '@/lib/seo/metadata';
import type { Metadata } from 'next';
import { getPolicy } from '@/lib/shopify/policies';
import PolicyLayout from '@/components/policies/PolicyLayout';

export async function generateMetadata(): Promise<Metadata> {
  return generateSeo({"title": "Terms of Service", "description": "Read the terms for using Bakya’s website and placing orders, including product information, purchasing conditions and customer responsibilities.", "path": "/terms-of-service"});
}

export default async function TermsOfServicePage() {
  const policy = await getPolicy('termsOfService');

  return <PolicyLayout policy={policy} policyName="Terms of Service" />;
}
