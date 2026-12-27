# Bakya SEO change report

These changes are in the local workspace. They have not been committed, pushed or deployed, and no Shopify, Vercel, Hostinger or Razorpay settings were changed. Existing unrelated working changes were preserved.

## What changed

| Area | Changes | Main files |
| --- | --- | --- |
| Titles and descriptions | Concise, page-specific copy for home, categories, about, contact, size guide, policy and commercial landing pages. Brand suffix added once. Shopify product/editor SEO overrides remain supported. | `src/lib/seo/metadata.ts`, `src/lib/seo.config.ts`, route metadata |
| Facebook and Twitter/X previews | Explicit OG and Twitter titles, descriptions and images. Working default image replaces the broken collection image reference; malformed or empty image inputs fall back safely. About/contact use the shop photograph; products use Shopify images. | `src/lib/seo/metadata.ts`, `src/lib/seo/product.ts` |
| Canonical URLs | Policy pages identify themselves. Removed the root homepage canonical that unrelated pages inherited. Products, offers, breadcrumbs and sitemap share a stable category selection. Legacy product, shop, search and legal routes resolve to the maintained routes. | `src/lib/routes/index.ts`, product/category routes, `src/app/sitemap.ts`, `next.config.js` |
| Crawl access | Next.js rendering assets are no longer blocked. Public search/AI crawler rules use the same exclusions. Public cart and admin sign-in can be crawled to read noindex. | `src/app/robots.ts` |
| Indexing | Added noindex to admin, authentication, account, cart, wishlist, tracking, comparison and illustrative rate pages. Internal search remains usable but excluded from indexing. | Route layouts and search metadata |
| Product schema | Removed blanket sterling-silver material, invented free shipping, fixed return windows and arbitrary price expiry. Material uses supplied product data. Variant offers retain actual prices, currencies and availability. Category lists no longer claim every item is in stock. | `src/lib/schema.ts`, canonical product route |
| FAQs | Product FAQs and their schema use one shared source. Homepage FAQs and schema also share one source. Removed universal certification, gift-box and fixed delivery promises. | `src/lib/seo/product.ts`, `src/lib/seo/faqs.ts` |
| Content accuracy | Removed unsupported claims from landing/topic pages, contact answers, trust and promotion components. Removed demo testimonials from the homepage. Removed random rate fluctuations and clearly labelled example figures; excluded that page from the sitemap. | Home, contact and landing components |
| Discovery | Added commercial/topic landing pages and published blog categories to the sitemap. Static pages no longer pretend to be updated on every request. Product/article timestamps use available source dates; repeated cursors and duplicate product entries are guarded. | `src/app/sitemap.ts` |
| Pagination | Added crawlable next-product links while retaining infinite scrolling. Server rendering accepts the cursor. Guards prevent overlapping loads and stale responses after a filter change. Campaign parameters such as UTM and click IDs are not product filters. Blog pages have pagination canonicals; invalid page numbers do not expose indexable duplicate content. | `InfiniteProductGrid.tsx`, category/search routes, blog routes, `src/lib/url-params.ts` |
| Conversion measurement | Connected product views, successful cart additions and checkout starts. Quantity and currency are included where available. Analytics errors must not prevent checkout. No purchase event is emitted before payment. | `src/lib/analytics.ts`, product/cart/checkout components |
| Font reliability | Reused Inter, Montserrat and Playfair Display as local variable fonts, including required italics. Included their SIL Open Font Licences. Builds no longer need Google Fonts responses; normal and italic styles remain available. | `src/styles/fonts.ts`, `src/styles/fonts/` |
| Heading and schema output | Homepage has one stable primary H1. Shared JSON-LD output escapes script-closing text. | Hero/home, `SchemaScript.tsx` |

The About page design was retained. Its typeface definitions now use the shared local font files.

## Examples of titles

| Page | Title |
| --- | --- |
| Home | Silver Jewellery Online from Tirunelveli \| Bakya |
| Main collection | Shop Silver Jewellery Online \| Kolusu, Rings & Chains \| Bakya |
| Anklets | Silver Anklets & Kolusu Online \| Bakya |
| Rings | Silver Rings Online \| Bakya |
| Product example | Chain Kolusu Silver Anklet 10 inch for Women \| Bakya |
| Shipping | Shipping Policy \| Bakya |
| Journal | Silver Jewellery Guides & Care \| Bakya Journal |

Product titles no longer acquire an automatic “92.5 BIS” claim. Exact product facts and deliberate SEO overrides still come from Shopify. Google may choose a different displayed search title or snippet; rankings and traffic gains are not guaranteed.

## Validation

- `npm run build`: passed, using the normal Turbopack build after switching to local fonts.
- `npx next build --webpack`: also passed during verification.
- `npm run test:seo`: 19 regression checks passed. These cover missing/malformed images, blank SEO fields, canonical stability, FAQ consistency, variant stock and pricing, JSON-LD escaping, campaign parameters, sitemap failures/repeated cursors and analytics behaviour.
- Local production checks passed: 16 public pages, five noindex pages, three invalid URLs, three permanent redirects, robots.txt and the sitemap. These checks verify returned HTML, not visual layout or a completed purchase. Re-run with `node scripts/check-seo-pages.cjs http://127.0.0.1:3100`; it performs GET requests only.
- Full TypeScript checking is not clean: existing errors remain in authentication validation, admin editor components, gallery/card typing and mock data. The existing Next configuration skips build-time type validation; that setting was not loosened by this change. A passing build is not a claim that the entire project passes TypeScript.
- No real payment or order was placed. Account dashboards, video uploads, live checkout completion and payment-gateway activation still require manual checks.

## What you must do after deployment

1. **Vercel:** deploy the changed code. Keep the existing Shopify domain and credentials. No DNS or checkout-domain changes are required for this SEO work.
2. **Analytics:** use `NEXT_PUBLIC_GA4_ID` for GA4, `NEXT_PUBLIC_META_PIXEL_ID` for Meta and optionally `NEXT_PUBLIC_CLARITY_ID` for Clarity. `NEXT_PUBLIC_ANALYTICS_ID` alone does not configure the existing GA4 component. Add `NEXT_PUBLIC_GSC_VERIFICATION` only if using Google's HTML meta-tag verification. Redeploy after public environment-variable changes.
3. **Shopify products:** verify material, purity, sizes, weight, certification, images and SEO fields for every item. The code cannot validate a physical hallmark. Confirm all deliberate SEO overrides agree with the actual product data.
4. **Shopify policies:** confirm actual shipping charges, delivery estimates and return eligibility. Published Shopify policies remain authoritative; this work did not change their terms. Shipping/return structured-data enhancements can be added once those rules are confirmed and represented accurately.
5. **Shopify checkout analytics:** verify the Google & YouTube/Customer Events setup for completed purchases. Configure cross-domain measurement for `www.bakya.in` and `checkout.bakya.in` and check that one order creates one purchase event. Do not add a second purchase tracker without checking duplication.
6. **Search Console:** submit `https://www.bakya.in/sitemap.xml`; inspect the homepage, a category and a product. Check Google-selected canonicals, crawl access, indexed pages and Core Web Vitals after recrawling. Submit to Bing Webmaster Tools as well if not already done.
7. **Schema/social validation:** test a product with Google's Rich Results Test; inspect Facebook Sharing Debugger and a Twitter/X preview. Social networks can retain old previews until their cache is refreshed.
8. **Business facts:** confirm the address, map pin, phone number, opening hours and founding year in `src/lib/seo.config.ts`; match them to Google Business Profile.
9. **Merchant Center:** verify your product feed, stock, prices, shipping and returns. No Merchant Center account changes were made here.
10. **Manual shopping checks:** test desktop and mobile navigation, filters, load-more links, available and sold-out products, variant selection, cart quantities, Buy Now and checkout. Also check admin login, blog editor and video library. Do not treat local SEO checks as a payment-gateway test.

## Remaining growth work

Use Search Console queries and GA4 sales data to decide the next content priorities. Useful topics include kolusu sizing, silver purity, ring sizing, jewellery care and gifting. Add original product photography, genuine reviews and helpful internal links. Earn relevant local/editorial backlinks; adding outbound links does not create backlinks to Bakya. No paid links or fabricated reviews were added.

Public AI crawler access is configured, but this does not guarantee inclusion or citations. No special AI ranking claim is made, and no `llms.txt` file was added as a supposed Google requirement. FAQ content is useful to shoppers; jewellery sites should not expect Google's restricted FAQ rich-result display.

## Research used

Competitor pages were reviewed for category naming and shopping intent, without copying their wording or adopting their purity/shipping claims:

- [GIVA silver jewellery](https://www.giva.co/collections/silver-jewellery)
- [GIVA anklets](https://www.giva.co/collections/anklets)
- [Kushal’s silver jewellery](https://www.kushals.com/collections/silver-jewellery)

Implementation references:

- [Google title links](https://developers.google.com/search/docs/appearance/title-link)
- [Google product structured data](https://developers.google.com/search/docs/appearance/structured-data/product)
- [Google pagination guidance](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading)
- [Google JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Google noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
- [Next.js font optimisation](https://nextjs.org/docs/app/getting-started/fonts)
