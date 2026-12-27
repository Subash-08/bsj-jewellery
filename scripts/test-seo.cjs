const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');

// Run source helpers without a browser, Shopify credentials or a generated Next build.
const resolve = Module._resolveFilename;
Module._resolveFilename = function (request, ...args) {
    return resolve.call(this, request.startsWith('@/') ? path.join(__dirname, '../src', request.slice(2)) : request, ...args);
};
for (const extension of ['.ts', '.tsx']) require.extensions[extension] = function (module, filename) {
    const result = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
        compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
        fileName: filename,
    });
    module._compile(result.outputText, filename);
};

const { generateSeo, seoTitle, seoDescription } = require('../src/lib/seo/metadata.ts');
const { getProductUrl, getPrimaryCollectionHandle } = require('../src/lib/routes/index.ts');
const { productMetadata, productFaqs } = require('../src/lib/seo/product.ts');
const { productSchema, faqSchema, collectionPageSchema } = require('../src/lib/schema.ts');
const { serializeJsonLd } = require('../src/components/seo/SchemaScript.tsx');
const robots = require('../src/app/robots.ts').default;
const fixture = {
    handle: 'chain-kolusu', title: 'Chain Kolusu Silver Anklet | Bakya', description: 'A traditional silver anklet with 90% purity.',
    productType: 'Silver Anklet', images: [], variants: [],
    collections: { edges: [{ node: { handle: 'gifting-edit' } }, { node: { handle: 'anklet' } }] },
    jewelryMetafields: { 'Purity Percentage': 90 },
};

test('titles use one suffix and handle blank input', () => {
    assert.equal(seoTitle('Silver Rings | Bakya'), 'Silver Rings | Bakya');
    assert.equal(seoTitle('Silver Rings | Bakya Silver Jewellery'), 'Silver Rings | Bakya');
    assert.equal(seoTitle(''), 'Bakya');
    assert.equal(seoTitle('About Bakya | Jewellery Since 1997'), 'About Bakya | Jewellery Since 1997');
    assert.equal(seoTitle('Care Guides | Bakya Journal'), 'Care Guides | Bakya Journal');
});
test('descriptions remove markup and truncate long unbroken text safely', () => {
    assert.equal(seoDescription('<p>Silver   rings</p>'), 'Silver rings');
    assert.ok(seoDescription('x'.repeat(300)).length <= 160);
    assert.ok(seoDescription('silver rings '.repeat(50)).length <= 160);
});
test('social cards use a working fallback and self canonical', () => {
    const meta = generateSeo({ title: 'Silver Rings', description: 'Browse rings.', path: '/silver-jewellery/rings' });
    assert.equal(meta.alternates.canonical, 'https://www.bakya.in/silver-jewellery/rings');
    assert.equal(meta.openGraph.images[0].url, 'https://www.bakya.in/og-default.jpg');
    assert.equal(meta.twitter.title, meta.openGraph.title);
    assert.equal(meta.twitter.images[0], meta.openGraph.images[0].url);
    assert.ok(fs.existsSync(path.join(__dirname, '../public/og-default.jpg')));
});
test('blank, malformed and non-web social image URLs fall back safely', () => {
    for (const image of ['', 'https://', 'javascript:alert(1)']) {
        assert.equal(generateSeo({ title: 'Test', description: 'Test.', image }).twitter.images[0], 'https://www.bakya.in/og-default.jpg');
    }
});
test('noindex applies to Google as well as generic crawlers', () => {
    const meta = generateSeo({ title: 'Search', description: 'Search results.', noindex: true });
    assert.equal(meta.robots.index, false);
    assert.equal(meta.robots.googleBot.index, false);
});
test('canonical category is stable across collection ordering', () => {
    const reversed = { ...fixture, collections: { edges: [...fixture.collections.edges].reverse() } };
    assert.equal(getPrimaryCollectionHandle(fixture), 'anklet');
    assert.equal(getPrimaryCollectionHandle(reversed), 'anklet');
    assert.equal(getProductUrl('chain-kolusu', 'anklet'), '/silver-jewellery/anklets/chain-kolusu');
    assert.equal(getPrimaryCollectionHandle({}), 'all');
});
test('product metadata respects supplied data without inventing purity or certification', () => {
    const meta = productMetadata(fixture);
    assert.equal(meta.title.absolute, 'Chain Kolusu Silver Anklet | Bakya');
    assert.ok(!meta.title.absolute.includes('92.5'));
    assert.ok(!meta.description.includes('BIS'));
    assert.equal(meta.alternates.canonical, 'https://www.bakya.in/silver-jewellery/anklets/chain-kolusu');
});
test('blank Shopify SEO fields use product text and empty images use fallback', () => {
    const meta = productMetadata({ ...fixture, seo: { title: ' ', description: ' ' } });
    assert.equal(meta.description, fixture.description);
    assert.match(meta.twitter.images[0], /og-default\.jpg$/);
});
test('FAQ schema matches the shared visible product FAQ answers', () => {
    const faqs = productFaqs(fixture);
    const schema = faqSchema(faqs);
    assert.match(faqs[0].a, /90%/);
    assert.deepEqual(schema.mainEntity.map(item => item.acceptedAnswer.text), faqs.map(faq => faq.a));
    assert.ok(!JSON.stringify(faqs).includes('92.5'));
    assert.ok(!productFaqs({ ...fixture, jewelryMetafields: {} }).some(faq => faq.q.includes('purity')));
});
test('product offers do not invent shipping, return windows or price expiry', () => {
    const schema = productSchema({ name: 'Anklet', description: '', images: [], sku: 'anklet', url: 'https://www.bakya.in/product', category: 'Anklet', price: '100', availability: 'OutOfStock' });
    assert.equal(schema.material, undefined);
    assert.equal(schema.offers.shippingDetails, undefined);
    assert.equal(schema.offers.hasMerchantReturnPolicy, undefined);
    assert.equal(schema.offers.priceValidUntil, undefined);
    assert.match(schema.offers.availability, /OutOfStock$/);
});
test('variant offers retain individual prices, currencies and availability', () => {
    const schema = productSchema({ name: 'Ring', description: '', images: [], sku: 'ring', url: 'https://www.bakya.in/ring', category: 'Ring', price: '100', variants: [
        { sku: 'small', price: { amount: '100', currencyCode: 'INR' }, availableForSale: false },
        { sku: 'large', price: { amount: '120', currencyCode: 'INR' }, availableForSale: true },
    ] });
    assert.equal(schema.offers[0].price, '100');
    assert.match(schema.offers[0].availability, /OutOfStock$/);
    assert.match(schema.offers[1].availability, /InStock$/);
});
test('collection lists do not claim every product is in stock', () => {
    const schema = collectionPageSchema({ name: 'Rings', description: '', url: '/silver-jewellery/rings', products: [{ name: 'Ring', url: '/ring', image: '', price: '100' }] });
    assert.ok(!JSON.stringify(schema).includes('InStock'));
});
test('JSON-LD safely round-trips script-closing text', () => {
    const value = { description: '</script><script>alert(1)</script>' };
    const json = serializeJsonLd(value);
    assert.ok(!json.includes('<'));
    assert.deepEqual(JSON.parse(json), value);
});
test('all crawler groups allow Next rendering assets and exclude API endpoints', () => {
    for (const rule of robots().rules) {
        assert.ok(!rule.disallow.some(pattern => pattern.startsWith('/_next')));
        assert.ok(rule.disallow.includes('/api/'));
    }
});

test('campaign attribution parameters are not product filters', () => {
    const { isTrackingParameter } = require('../src/lib/url-params.ts');
    for (const key of ['utm_source', 'utm_campaign', 'gclid', 'fbclid', '_gl']) assert.equal(isTrackingParameter(key), true);
    for (const key of ['price', 'gender', 'purity']) assert.equal(isTrackingParameter(key), false);
});

let feed = async () => ({ products: [], pageInfo: { hasNextPage: false, endCursor: null } });
const load = Module._load;
Module._load = function (request, ...args) {
    if (request === '@/lib/shopify/client') return { getProducts: (...args) => feed(...args) };
    if (request === '@/lib/blog') return { getPublishedPosts: () => [{ slug: 'silver-care', category: 'Silver Care', dateModified: '2026-11-01T10:00:00Z' }] };
    return load.call(this, request, ...args);
};
const sitemap = require('../src/app/sitemap.ts').default;

test('sitemap includes landing pages, real article dates and no simulated prices', async () => {
    const pages = await sitemap();
    for (const slug of ['daily-wear-silver-jewellery', 'temple-silver-jewellery', 'silver-gifts-for-women', 'silver-jewellery-under-1500']) assert.ok(pages.some(page => page.url.endsWith('/' + slug)));
    assert.ok(!pages.some(page => page.url.endsWith('/live-prices')));
    assert.equal(pages.find(page => page.url.endsWith('/blog/silver-care')).lastModified, '2026-11-01T10:00:00Z');
    assert.equal(pages.find(page => page.url.endsWith('/about')).lastModified, undefined);
});

test('sitemap stops repeated cursors and deduplicates canonical products', async () => {
    let calls = 0;
    feed = async () => {
        calls += 1;
        return { products: [{ ...fixture, updatedAt: 'invalid date' }], pageInfo: { hasNextPage: true, endCursor: 'same-cursor' } };
    };
    const pages = await sitemap();
    assert.equal(calls, 2);
    const matches = pages.filter(page => page.url.endsWith('/anklets/chain-kolusu'));
    assert.equal(matches.length, 1);
    assert.equal(matches[0].lastModified, undefined);
});

test('sitemap still serves public pages when Shopify is unavailable', async () => {
    feed = async () => { throw new Error('Shopify unavailable'); };
    const pages = await sitemap();
    assert.ok(pages.some(page => page.url.endsWith('/contact')));
    assert.ok(pages.some(page => page.url.endsWith('/blog/silver-care')));
});

test('cart analytics reflect quantity and currency; checkout survives blocked analytics', () => {
    const events = [];
    global.window = { gtag: (...event) => events.push(event) };
    const analytics = require('../src/lib/analytics.ts');
    analytics.trackAddToCart({ name: 'Ring', sku: 'ring', price: '100', quantity: 3, currency: 'INR' });
    assert.equal(events[0][2].value, 300);
    assert.equal(events[0][2].items[0].quantity, 3);
    window.gtag = () => { throw new Error('Tracker blocked'); };
    assert.doesNotThrow(() => analytics.trackBeginCheckout([{ item_id: 'ring', quantity: 1 }]));
    delete global.window;
    assert.doesNotThrow(() => analytics.trackViewItem({ name: 'Ring', sku: 'ring', price: '100', category: 'Ring' }));
});
