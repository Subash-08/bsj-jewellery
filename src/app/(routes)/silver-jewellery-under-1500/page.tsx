import { generateSeo } from '@/lib/seo/metadata';
import Link from 'next/link'
import type { Metadata } from 'next'
import { playfair, montserrat } from '@/styles/fonts';
import { SITE } from '@/lib/seo.config'
import { faqSchema, collectionPageSchema, breadcrumbSchema } from '@/lib/schema'
import { SchemaScript } from '@/components/seo/SchemaScript'
import { QuickAnswer } from '@/components/seo/QuickAnswer'
import { getCollectionProducts } from '@/lib/shopify/client'
import { ProductCard } from '@/components/product/ProductCard'
import { ProductGridMixedLayout } from '@/components/collection-showcase/ProductGridMixedLayout'


const PAGE_URL = `${SITE.domain}/silver-jewellery-under-1500`

export const metadata: Metadata = generateSeo({"title": "Silver Jewellery Under ₹1,500 | Rings & Pendants", "description": "Explore Bakya silver jewellery listed at ₹1,500 or less. Compare available rings, pendants and chains; check final charges and availability at checkout.", "path": "/silver-jewellery-under-1500"})

const FAQS = [
  {
    "q": "Which products appear in this selection?",
    "a": "This page shows selected products with a listed starting price of ₹1,500 or less. Other variants may cost more. Prices and availability can change."
  },
  {
    "q": "Does the ₹1,500 budget include delivery?",
    "a": "The selection uses the listed product price. Check the final total, shipping charges and applicable taxes at checkout."
  },
  {
    "q": "How can I confirm silver purity?",
    "a": "Read the material and purity details on the individual product page. Ask Bakya for any certification details you need before purchasing."
  }
]

export default async function SilverJewelleryUnder1500Page() {
  const whatsappPhone = SITE.social.whatsapp.replace(/[^0-9]/g, '')
  const [pendantResult, ringResult, chainResult] = await Promise.all([
    getCollectionProducts({ handle: 'pendant', sortKey: 'PRICE' }).catch(() => undefined),
    getCollectionProducts({ handle: 'ring', sortKey: 'PRICE' }).catch(() => undefined),
    getCollectionProducts({ handle: 'chain', sortKey: 'PRICE' }).catch(() => undefined),
  ])
  const under1500 = [
    ...(pendantResult?.products ?? []).filter(p => parseFloat(p.priceRange.minVariantPrice.amount) <= 1500).slice(0, 4),
    ...(ringResult?.products ?? []).filter(p => parseFloat(p.priceRange.minVariantPrice.amount) <= 1500).slice(0, 4),
    ...(chainResult?.products ?? []).filter(p => parseFloat(p.priceRange.minVariantPrice.amount) <= 1500).slice(0, 4),
  ]

  return (
    <>
      <SchemaScript
        schema={[
          collectionPageSchema({
            name: "Silver Jewellery Under ₹1,500 | Rings & Pendants",
            description: "Explore Bakya silver jewellery listed at ₹1,500 or less. Compare available rings, pendants and chains; check final charges and availability at checkout.",
            url: PAGE_URL,
            products: [],
          }),
          faqSchema(FAQS),
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Silver Jewellery Under ₹1,500', url: '/silver-jewellery-under-1500' },
          ]),
        ]}
      />

      <main className="bg-white min-h-screen">

        {/* Hero */}
        <div className="bg-[#230532] py-10 md:py-14 px-4 text-center">
          <nav aria-label="Breadcrumb" className="mb-4">
            <p className={`${montserrat.className} text-[#EAE2F0]/70 text-[11px] uppercase tracking-widest flex items-center justify-center gap-2`}>
              <Link href="/" className="hover:text-[#EAE2F0] transition-colors">Home</Link>
              <span>&rsaquo;</span>
              <span className="text-[#EAE2F0]/50">Silver Jewellery Under ₹1,500</span>
            </p>
          </nav>
          <h1 className={`${playfair.className} text-white text-2xl md:text-[38px] font-bold max-w-3xl mx-auto leading-tight`}>
            Silver Jewellery Under ₹1,500
          </h1>
          <p className={`${montserrat.className} text-[#EAE2F0]/70 text-[13px] mt-3 max-w-xl mx-auto`}>
            Explore selected designs within your product budget.
          </p>
        </div>

        <div className="max-w-[1300px] mx-auto px-4 md:px-8 py-10">

          {/* Intro Text - Minimal, catalog-style */}
          <div className="mb-10 text-center">
            <h2 className={`${playfair.className} text-[#230532] text-[22px] md:text-[28px] font-bold mb-4`}>
              Genuine Silver Under &#8377;1,500
            </h2>
            <p className={`${montserrat.className} text-stone-600 text-[13px] md:text-[14px] leading-relaxed max-w-2xl mx-auto`}>
              Compare listed prices, sizes, materials and purity. Final charges are shown at checkout.
            </p>
          </div>

          {/* Mixed Editorial Product Grid */}
          <div className="mb-10">
            {under1500.length > 0 ? (
              <ProductGridMixedLayout
                products={under1500}
                collectionHandle="all"
                editorialBlocks={[
                  {
                    position: 3,
                    type: "collection-story",
                    content: {
                      title: "Know Your Product",
                      description: "Read the listed material, purity, dimensions and weight before choosing a piece.",
                    }
                  },
                  {
                    position: 8,
                    type: "large-image",
                    content: {
                      title: "Affordable Luxury",
                      description: "Real silver. Real craftsmanship. Accessible prices.",
                      imageUrl: under1500[3]?.images?.[0]?.url || under1500[0]?.images?.[0]?.url || 'https://images.unsplash.com/photo-1622398925373-3f9efa8ce462?auto=format&fit=crop&q=80&w=1200'
                    }
                  }
                ]}
              />
            ) : (
              <div className="rounded-[16px] border border-[#EDE8E0] bg-[#FAF8F5] py-16 text-center shadow-sm">
                <p className={`${montserrat.className} text-stone-400 text-sm`}>Products coming soon</p>
              </div>
            )}
          </div>

          {/* BIS trust note */}
          <div className="mb-10 rounded-lg border border-amber-200 bg-amber-50 px-6 py-5">
            <p className={`${montserrat.className} text-amber-800 text-[13px] font-semibold mb-1`}>
              How to verify genuine silver
            </p>
            <p className={`${montserrat.className} text-amber-700 text-[13px] leading-relaxed`}>
              Check the material, purity and available certification information on each product page.
              Contact Bakya before purchase if you need help confirming a detail.
            </p>
          </div>

          {/* FAQ */}
          <section aria-labelledby="faq-heading" className="mb-12">
            <h2
              id="faq-heading"
              className={`${playfair.className} text-[#230532] text-2xl md:text-[28px] font-bold mb-6`}
            >
              Budget Silver — Common Questions
            </h2>
            <div className="space-y-3">
              {FAQS.map((faq, i) => (
                <details
                  key={i}
                  className="border border-stone-200 rounded-lg overflow-hidden group"
                >
                  <summary className={`${montserrat.className} font-semibold text-[#230532] cursor-pointer text-[14px] md:text-[15px] px-5 py-4 list-none flex items-center justify-between hover:bg-[#EAE2F0]/30 transition-colors`}>
                    {faq.q}
                    <span className="text-[#D4AF37] text-lg ml-3 flex-shrink-0">+</span>
                  </summary>
                  <p className={`${montserrat.className} text-stone-600 text-[14px] leading-relaxed px-5 pb-4 pt-1`}>
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* Internal links + WhatsApp CTA */}
          <div className="pt-6 border-t border-stone-100">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/silver-jewellery/pendants"
                className={`${montserrat.className} text-[#230532] text-[12px] font-semibold border border-[#230532] px-4 py-2 rounded-full hover:bg-[#EAE2F0] transition-colors`}
              >
                Silver Pendants
              </Link>
              <Link
                href="/silver-jewellery/rings"
                className={`${montserrat.className} text-stone-500 text-[12px] border border-stone-300 px-4 py-2 rounded-full hover:bg-stone-50 transition-colors`}
              >
                Silver Rings
              </Link>
              <Link
                href="/daily-wear-silver-jewellery"
                className={`${montserrat.className} text-stone-500 text-[12px] border border-stone-300 px-4 py-2 rounded-full hover:bg-stone-50 transition-colors`}
              >
                Daily Wear
              </Link>
              <Link
                href="/silver-gifts-for-women"
                className={`${montserrat.className} text-stone-500 text-[12px] border border-stone-300 px-4 py-2 rounded-full hover:bg-stone-50 transition-colors`}
              >
                Silver Gifts
              </Link>
              <Link
                href="/silver-jewellery"
                className={`${montserrat.className} text-stone-500 text-[12px] border border-stone-300 px-4 py-2 rounded-full hover:bg-stone-50 transition-colors`}
              >
                All Silver Jewellery
              </Link>
              <a
                href={`https://wa.me/${whatsappPhone}?text=${encodeURIComponent('Hi Bakya! I want to know about silver jewellery options under ₹1,500.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`${montserrat.className} ml-auto flex items-center gap-2 text-[12px] font-semibold text-white bg-[#25D366] px-4 py-2 rounded-full hover:bg-[#20bd5a] transition-colors`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.49" /></svg>
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
