import { productMetadata, productFaqs as buildProductFaqs } from '@/lib/seo/product';
import { generateSeo } from '@/lib/seo/metadata';
import { getProduct, getCollectionProducts, getProductRecommendations, getComplementaryProducts } from '@/lib/shopify/client';
import { ProductCard } from '@/components/product/ProductCard';
import { notFound, permanentRedirect } from 'next/navigation';
import type { Metadata } from 'next';
import type { Product } from '@/types/shopify/product';
import type { ReviewSummaryData, JudgeMeReview } from '@/types/review';
import ProductPageClient from '@/components/product/ProductPageClient';
import { getReviews, getReviewSummary, extractNumericProductId } from '@/lib/judgeme';
import { getShopifyHandle, getProductUrl, getPrimaryCollectionHandle, getCollectionUrl } from '@/lib/routes';
import Link from 'next/link';
import { playfair, montserrat } from '@/styles/fonts';
import { SITE } from '@/lib/seo.config';
import { productSchema, faqSchema, collectionPageSchema, breadcrumbSchema, webPageSchema } from '@/lib/schema';
import { SchemaScript } from '@/components/seo/SchemaScript';
import { QuickAnswer } from '@/components/seo/QuickAnswer';

// Revalidate every hour — allows static shell rendering for Googlebot
export const revalidate = 3600;


// ─── FILTER PAGES ────────────────────────────────────────────────────────────

type FilterPageData = {
    h1: string
    metaTitle: string
    metaDescription: string
    quickAnswer: string
    intro: string
    faqs: Array<{ q: string; a: string }>
}

const FILTER_PAGES: Record<string, Record<string, FilterPageData>> = {
  "anklets": {
    "bridal-kolusu": {
      "h1": "Bridal Silver Kolusu",
      "metaTitle": "Bridal Silver Kolusu | Traditional Anklet Designs",
      "metaDescription": "Explore traditional silver kolusu for bridal styling. Compare designs, ankle sizes, listed weight and purity at Bakya before ordering.",
      "quickAnswer": "Explore traditional silver kolusu for bridal styling. Compare designs, ankle sizes, listed weight and purity at Bakya before ordering.",
      "intro": "Check each product page for the available material, purity, dimensions and weight. Contact Bakya for help choosing a design. Delivery charges and estimates are shown at checkout.",
      "faqs": [
        {
          "q": "How can I check the product details?",
          "a": "Each product page lists available material, purity, size and weight information. Contact Bakya before ordering if you need to confirm a detail."
        },
        {
          "q": "Where can I find delivery and return information?",
          "a": "Review our Shipping Policy and Return and Refund Policy before ordering. Available delivery options and charges are shown at checkout."
        }
      ]
    }
  },
  "rings": {
    "under-2000": {
      "h1": "Silver Rings Under ₹2,000",
      "metaTitle": "Silver Rings Under ₹2,000",
      "metaDescription": "Browse selected silver rings with a starting price of ₹2,000 or less. Check available sizes, material and current variant prices at Bakya.",
      "quickAnswer": "Browse selected silver rings with a starting price of ₹2,000 or less. Check available sizes, material and current variant prices at Bakya.",
      "intro": "Check each product page for the available material, purity, dimensions and weight. Contact Bakya for help choosing a design. Delivery charges and estimates are shown at checkout.",
      "faqs": [
        {
          "q": "How can I check the product details?",
          "a": "Each product page lists available material, purity, size and weight information. Contact Bakya before ordering if you need to confirm a detail."
        },
        {
          "q": "Where can I find delivery and return information?",
          "a": "Review our Shipping Policy and Return and Refund Policy before ordering. Available delivery options and charges are shown at checkout."
        }
      ]
    },
    "heart-rings": {
      "h1": "Heart Silver Rings",
      "metaTitle": "Heart Silver Rings | Gifts & Everyday Designs",
      "metaDescription": "Explore heart-design silver rings at Bakya. Compare available styles, ring sizes, finishes and current prices for everyday wear or gifting.",
      "quickAnswer": "Explore heart-design silver rings at Bakya. Compare available styles, ring sizes, finishes and current prices for everyday wear or gifting.",
      "intro": "Check each product page for the available material, purity, dimensions and weight. Contact Bakya for help choosing a design. Delivery charges and estimates are shown at checkout.",
      "faqs": [
        {
          "q": "How can I check the product details?",
          "a": "Each product page lists available material, purity, size and weight information. Contact Bakya before ordering if you need to confirm a detail."
        },
        {
          "q": "Where can I find delivery and return information?",
          "a": "Review our Shipping Policy and Return and Refund Policy before ordering. Available delivery options and charges are shown at checkout."
        }
      ]
    }
  },
  "bracelets": {
    "gifting": {
      "h1": "Silver Bracelets for Gifting",
      "metaTitle": "Silver Bracelets for Gifting",
      "metaDescription": "Find silver bracelet gift ideas at Bakya. Compare designs and wrist sizes, then contact our team to confirm fit and packaging.",
      "quickAnswer": "Find silver bracelet gift ideas at Bakya. Compare designs and wrist sizes, then contact our team to confirm fit and packaging.",
      "intro": "Check each product page for the available material, purity, dimensions and weight. Contact Bakya for help choosing a design. Delivery charges and estimates are shown at checkout.",
      "faqs": [
        {
          "q": "How can I check the product details?",
          "a": "Each product page lists available material, purity, size and weight information. Contact Bakya before ordering if you need to confirm a detail."
        },
        {
          "q": "Where can I find delivery and return information?",
          "a": "Review our Shipping Policy and Return and Refund Policy before ordering. Available delivery options and charges are shown at checkout."
        }
      ]
    }
  },
  "chains": {
    "mens-chains": {
      "h1": "Silver Chains for Men",
      "metaTitle": "Silver Chains for Men | Styles & Sizes",
      "metaDescription": "Explore silver chains for men at Bakya. Compare chain lengths, designs, listed material and weight before choosing your fit.",
      "quickAnswer": "Explore silver chains for men at Bakya. Compare chain lengths, designs, listed material and weight before choosing your fit.",
      "intro": "Check each product page for the available material, purity, dimensions and weight. Contact Bakya for help choosing a design. Delivery charges and estimates are shown at checkout.",
      "faqs": [
        {
          "q": "How can I check the product details?",
          "a": "Each product page lists available material, purity, size and weight information. Contact Bakya before ordering if you need to confirm a detail."
        },
        {
          "q": "Where can I find delivery and return information?",
          "a": "Review our Shipping Policy and Return and Refund Policy before ordering. Available delivery options and charges are shown at checkout."
        }
      ]
    }
  },
  "pendants": {
    "religious": {
      "h1": "Religious Silver Pendants",
      "metaTitle": "Religious Silver Pendants | Devotional Designs",
      "metaDescription": "Browse devotional silver pendants at Bakya. Check the design, material, finish and dimensions, and confirm whether a chain is included.",
      "quickAnswer": "Browse devotional silver pendants at Bakya. Check the design, material, finish and dimensions, and confirm whether a chain is included.",
      "intro": "Check each product page for the available material, purity, dimensions and weight. Contact Bakya for help choosing a design. Delivery charges and estimates are shown at checkout.",
      "faqs": [
        {
          "q": "How can I check the product details?",
          "a": "Each product page lists available material, purity, size and weight information. Contact Bakya before ordering if you need to confirm a detail."
        },
        {
          "q": "Where can I find delivery and return information?",
          "a": "Review our Shipping Policy and Return and Refund Policy before ordering. Available delivery options and charges are shown at checkout."
        }
      ]
    }
  }
};

// ─────────────────────────────────────────────────────────────────────────────

type Props = {
    params: Promise<{ category: string; product: string }>;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params;

    // Filter page branch — keep as-is
    const filterData = FILTER_PAGES[params.category]?.[params.product];
    if (filterData) {
        return generateSeo({
            title: filterData.metaTitle, description: filterData.metaDescription,
            path: `/silver-jewellery/${params.category}/${params.product}`,
        });
    }

    // Regular product branch
    const product = await getProduct(params.product);
    if (!product) return { robots: { index: false } };

    return productMetadata(product);
}

export default async function ProductPage(props: Props) {
    const params = await props.params;

    // ── Filter page branch ────────────────────────────────────────────────────
    const filterData = FILTER_PAGES[params.category]?.[params.product];
    if (filterData) {
        const pageUrl = `${SITE.domain}/silver-jewellery/${params.category}/${params.product}`;
        const categoryLabel = params.category.charAt(0).toUpperCase() + params.category.slice(1);
        const filterLabel = filterData.h1.split('—')[0]?.trim() ?? filterData.h1;
        const whatsappPhone = SITE.social.whatsapp.replace(/[^0-9]/g, '');
        const shopifyHandle = getShopifyHandle(params.category);
        const filterResult = await getCollectionProducts({ handle: shopifyHandle }).catch(() => undefined);
        const filterProducts = (filterResult?.products ?? []).filter(product => {
            if (params.product === 'under-2000') return Number(product.priceRange.minVariantPrice.amount) <= 2000;
            if (params.product === 'heart-rings') return /heart/i.test(`${product.title} ${product.handle}`);
            if (params.product === 'religious') return /ganesh|vinay|trishul|cross|muslim|islam|om\b|linga|crescent/i.test(`${product.title} ${product.handle}`);
            return true;
        }).slice(0, 8);
        return (
            <>
                <SchemaScript schema={[
                    collectionPageSchema({ name: filterData.h1, description: filterData.metaDescription, url: pageUrl, products: [] }),
                    faqSchema(filterData.faqs),
                    breadcrumbSchema([
                        { name: 'Home', url: '/' },
                        { name: 'Silver Jewellery', url: '/silver-jewellery' },
                        { name: categoryLabel, url: `/silver-jewellery/${params.category}` },
                        { name: filterLabel, url: pageUrl },
                    ]),
                ]} />
                <main className="bg-white min-h-screen">
                    <div className="bg-[#230532] py-10 md:py-14 px-4 text-center">
                        <nav aria-label="Breadcrumb" className="mb-4">
                            <p className={`${montserrat.className} text-[#EAE2F0]/70 text-[11px] uppercase tracking-widest flex items-center justify-center gap-2`}>
                                <Link href="/" className="hover:text-[#EAE2F0] transition-colors">Home</Link>
                                <span>&rsaquo;</span>
                                <Link href="/silver-jewellery" className="hover:text-[#EAE2F0] transition-colors">Silver Jewellery</Link>
                                <span>&rsaquo;</span>
                                <Link href={`/silver-jewellery/${params.category}`} className="hover:text-[#EAE2F0] transition-colors">{categoryLabel}</Link>
                            </p>
                        </nav>
                        <h1 className={`${playfair.className} text-white text-2xl md:text-[38px] font-bold max-w-3xl mx-auto leading-tight`}>
                            {filterData.h1}
                        </h1>
                    </div>
                    <div className="max-w-[1060px] mx-auto px-4 md:px-8 py-10">
                        <QuickAnswer answer={filterData.quickAnswer} />
                        <p className={`${montserrat.className} text-stone-600 text-[15px] leading-relaxed mb-10 max-w-2xl`}>{filterData.intro}</p>
                        <div className="mb-14">
                            <h2 className={`${playfair.className} text-[#230532] text-xl md:text-2xl font-bold mb-5`}>
                                {filterLabel}
                            </h2>
                            {filterProducts.length > 0 ? (
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {filterProducts.map((product) => (
                                        <ProductCard key={product.id} product={product} collectionHandle={params.category} />
                                    ))}
                                </div>
                            ) : (
                                <div className="rounded-lg border border-[#EDE8E0] bg-[#FAF8F5] py-10 text-center">
                                    <p className={`${montserrat.className} text-stone-400 text-sm`}>Products coming soon</p>
                                </div>
                            )}
                            <div className="mt-6">
                                <Link href={`/silver-jewellery/${params.category}`} className={`${montserrat.className} inline-block text-[#230532] text-sm font-semibold border border-[#230532] px-5 py-2.5 rounded-full hover:bg-[#EAE2F0] transition-colors`}>
                                    Browse All {categoryLabel} →
                                </Link>
                            </div>
                        </div>
                        <section aria-labelledby="faq-heading" className="mb-12">
                            <h2 id="faq-heading" className={`${playfair.className} text-[#230532] text-2xl md:text-[28px] font-bold mb-6`}>Common Questions</h2>
                            <div className="space-y-3">
                                {filterData.faqs.map((faq, i) => (
                                    <details key={i} className="border border-stone-200 rounded-lg overflow-hidden">
                                        <summary className={`${montserrat.className} font-semibold text-[#230532] cursor-pointer text-[14px] md:text-[15px] px-5 py-4 list-none flex items-center justify-between hover:bg-[#EAE2F0]/30 transition-colors`}>
                                            {faq.q}<span className="text-[#D4AF37] text-lg ml-3 flex-shrink-0">+</span>
                                        </summary>
                                        <p className={`${montserrat.className} text-stone-600 text-[14px] leading-relaxed px-5 pb-4 pt-1`}>{faq.a}</p>
                                    </details>
                                ))}
                            </div>
                        </section>
                        <div className="pt-6 border-t border-stone-100">
                            <div className="flex flex-wrap items-center gap-3">
                                <Link href={`/silver-jewellery/${params.category}`} className={`${montserrat.className} text-[#230532] text-[12px] font-semibold border border-[#230532] px-4 py-2 rounded-full hover:bg-[#EAE2F0] transition-colors`}>All {categoryLabel}</Link>
                                <Link href="/silver-jewellery" className={`${montserrat.className} text-stone-500 text-[12px] border border-stone-300 px-4 py-2 rounded-full hover:bg-stone-50 transition-colors`}>All Silver Jewellery</Link>
                                <Link href="/silver-gifts-for-women" className={`${montserrat.className} text-stone-500 text-[12px] border border-stone-300 px-4 py-2 rounded-full hover:bg-stone-50 transition-colors`}>Silver Gifts</Link>
                                <a href={`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(`Hi Bakya! I want to know more about ${filterLabel}`)}`} target="_blank" rel="noopener noreferrer" className={`${montserrat.className} ml-auto flex items-center gap-2 text-[12px] font-semibold text-white bg-[#25D366] px-4 py-2 rounded-full hover:bg-[#20bd5a] transition-colors`}>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.49" /></svg>
                                    Ask on WhatsApp
                                </a>
                            </div>
                        </div>
                    </div>
                </main>
            </>
        );
    }
    // ─────────────────────────────────────────────────────────────────────────────

    const product = await getProduct(params.product);

    if (!product) {
        notFound();
    }

    const shopifyCollectionHandle = getShopifyHandle(params.category);

    // Validate if product belongs to this category
    const belongsToCategory = product.collections?.edges.some(
        (edge) => edge.node.handle === shopifyCollectionHandle
    );

    if (!belongsToCategory && shopifyCollectionHandle !== 'all') {
        notFound();
    }

    const canonicalPath = getProductUrl(product.handle, getPrimaryCollectionHandle(product));
    if (`/silver-jewellery/${params.category}/${params.product}` !== canonicalPath) permanentRedirect(canonicalPath);

    const { jewelryMetafields } = product;

    // ── Specifications ──────────────────────────────────────────────────
    const specifications = [
        { label: 'Metal Type', value: jewelryMetafields?.['Metal Type'] },
        { label: 'Purity', value: jewelryMetafields?.['Purity Percentage'] ? `${jewelryMetafields['Purity Percentage']}%` : (jewelryMetafields?.['Purity'] || null) },
        { label: 'Gross Weight', value: jewelryMetafields?.['Gross Weight'] ? `${jewelryMetafields['Gross Weight']} g` : null },
        { label: 'Net Weight', value: jewelryMetafields?.['Net Weight'] ? `${jewelryMetafields['Net Weight']} g` : null },
        { label: 'Stone Weight', value: jewelryMetafields?.['Stone Weight'] ? `${jewelryMetafields['Stone Weight']} carats` : null },
        { label: 'Stone Type', value: jewelryMetafields?.['Stone Type'] },
        { label: 'Stone Shape', value: jewelryMetafields?.['Stone Shape'] },
        { label: 'Stone Color', value: jewelryMetafields?.['Stone Color'] },
        { label: 'Category', value: jewelryMetafields?.['Jewellery Category'] },
        { label: 'Occasion', value: jewelryMetafields?.['Occasion'] },
        { label: 'Gender', value: jewelryMetafields?.['Gender'] },
        { label: 'Certification', value: jewelryMetafields?.['Certification Available'] ? 'Certified' : null },
        { label: 'Hallmark', value: jewelryMetafields?.['Hallmark Type'] },
        { label: 'Metal Color', value: jewelryMetafields?.['Metal Color'] },
        { label: 'Country of Origin', value: jewelryMetafields?.['Country of Origin'] },
    ].filter(spec => spec.value);

    // ── Price Breakdown ────────────────────────────────────────────────
    const priceBreakdown = {
        metalRate: jewelryMetafields?.['Metal Rate'] ? String(jewelryMetafields['Metal Rate']) : undefined,
        makingCharges: jewelryMetafields?.['Making Charge Value'] ? String(jewelryMetafields['Making Charge Value']) : undefined,
        gst: jewelryMetafields?.['GST Percentage'] ? String(jewelryMetafields['GST Percentage']) : undefined,
        gstAmount: jewelryMetafields?.['GST Amount'] ? String(jewelryMetafields['GST Amount']) : undefined,
    };

    // ── Breadcrumb ─────────────────────────────────────────────────────
    const currentCollectionNode = product.collections?.edges.find(e => e.node.handle === shopifyCollectionHandle)?.node;
    const breadcrumb = {
        collectionTitle: currentCollectionNode?.title || (shopifyCollectionHandle === 'all' ? 'All Jewellery' : product.productType || ''),
        collectionHandle: shopifyCollectionHandle,
        shortTitle: product.title.replace(/\s*\|\s*Bakya/i, '').slice(0, 60),
    };

    let relatedProducts: Product[] = [];

    try {
        // ONLY manual products (Shopify admin)
        relatedProducts = await getComplementaryProducts(product.handle);

        // Optional fallback (ONLY if empty)
        if (!relatedProducts.length && shopifyCollectionHandle) {
            const result = await getCollectionProducts({ handle: shopifyCollectionHandle });

            relatedProducts = result?.products
                ?.filter((p) => p.id !== product.id)
                ?.slice(0, 4) || [];
        }

    } catch (err) {
        console.error('Related product error:', err);
    }

    // ── JSON-LD Structured Data ────────────────────────────────────────
    const minPrice = product.priceRange.minVariantPrice;
    const productUrl = `${SITE.domain}${getProductUrl(product.handle, getPrimaryCollectionHandle(product))}`;

    // Reviews are disabled — use empty data
    const emptyReviews: { reviews: JudgeMeReview[]; summary: ReviewSummaryData } = { reviews: [], summary: { average: 0, count: 0, distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } } };
    const reviewData = emptyReviews;

    // Extract weight and GTIN from metafields
    const weightRaw = product.jewelryMetafields?.['Net Weight'] || product.jewelryMetafields?.['Gross Weight'];
    const weightGrams = weightRaw ? parseFloat(String(weightRaw)) : undefined;
    const barcode = (product.variants?.[0] as any)?.barcode ?? undefined;

    const productSchemaData = productSchema({
        name: product.title,
        description: product.description,
        images: product.images.map(img => img.url),
        variants: product.variants,
        price: minPrice.amount,
        currency: minPrice.currencyCode,
        sku: product.variants?.[0]?.sku || product.handle,
        ...(/^\d{13}$/.test(barcode || '') ? { gtin13: barcode } : {}),
        ...(weightGrams ? { weightGrams } : {}),
        url: productUrl,
        category: product.productType,
        availability: product.availableForSale ? 'InStock' : 'OutOfStock',
        material: jewelryMetafields?.['Metal Type'] || undefined,
    });

    const breadcrumbData = breadcrumbSchema([
        { name: 'Home', url: '/' },
        { name: 'Silver Jewellery', url: '/silver-jewellery' },
        { name: breadcrumb.collectionTitle || product.productType, url: getCollectionUrl(shopifyCollectionHandle) },
        { name: product.title.replace(/\|\s*Bakya.*/i, '').trim().slice(0, 60), url: productUrl },
    ]);

    const webPageData = webPageSchema({
        type: 'ItemPage',
        name: product.seo?.title || product.title,
        description: product.seo?.description || product.description?.slice(0, 160) || '',
        url: productUrl,
    });

    const productFaqs = buildProductFaqs(product);

    return (
        <>
            <SchemaScript schema={[
                productSchemaData,
                breadcrumbData,
                webPageData,
                faqSchema(productFaqs),
            ]} />
            <ProductPageClient
                product={product}
                faqs={productFaqs}
                specifications={specifications}
                priceBreakdown={priceBreakdown}
                breadcrumb={breadcrumb}
                relatedProducts={relatedProducts}
                initialReviews={reviewData.reviews}
                initialSummary={reviewData.summary}
            />
        </>
    );
}
