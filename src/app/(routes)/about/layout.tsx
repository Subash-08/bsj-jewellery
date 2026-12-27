import { generateSeo } from '@/lib/seo/metadata';
import type { Metadata } from 'next'
import { SchemaScript } from '@/components/seo/SchemaScript'
import { webPageSchema, localBusinessSchema } from '@/lib/schema'
import { SITE } from '@/lib/seo.config'

export const metadata: Metadata = generateSeo({
  "title": "About Bakya | Jewellery in Tirunelveli Since 1997",
  "description": "Meet the people behind Bakya by Bagyalakshmi Jewellers. Discover our Tirunelveli shop, our story since 1997 and our approach to silver jewellery.",
  "path": "/about",
  "image": "/about/bakya-store.jpg"
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SchemaScript
        schema={[
          webPageSchema({
            type: 'AboutPage',
            name: 'About Bakya — Handcrafted Silver Jewellery Since 1997',
            description:
              'Bakya by Bagyalakshmi Jewellers — a Tirunelveli jewellery shop story since 1997.',
            url: `${SITE.domain}/about`,
            breadcrumbs: [
              { name: 'Home', url: SITE.domain },
              { name: 'About', url: `${SITE.domain}/about` },
            ],
          }),
          localBusinessSchema(),
        ]}
      />
      {children}
    </>
  )
}
