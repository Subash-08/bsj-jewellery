const assert = require('node:assert/strict');
const base = process.argv[2] || 'http://127.0.0.1:3100';
const canonicalBase = 'https://www.bakya.in';
const publicPaths = ['/', '/about', '/contact', '/silver-jewellery', '/silver-jewellery/rings',
    '/silver-jewellery/anklets/chain-kolusu', '/shipping-policy', '/return-refund-policy',
    '/privacy-policy', '/terms-of-service', '/daily-wear-silver-jewellery',
    '/temple-silver-jewellery', '/silver-gifts-for-women', '/silver-jewellery-under-1500', '/blog', '/size-guide'];

function attribute(tag, name) { return tag.match(new RegExp(`\\b${name}="([^"]*)"`, 'i'))?.[1]; }
function meta(html, name) {
    return [...html.matchAll(/<meta\b[^>]*>/gi)].map(match => match[0])
        .filter(tag => attribute(tag, 'name') === name || attribute(tag, 'property') === name)
        .map(tag => attribute(tag, 'content'));
}
function canonical(html) {
    return [...html.matchAll(/<link\b[^>]*>/gi)].map(match => match[0])
        .filter(tag => attribute(tag, 'rel') === 'canonical').map(tag => attribute(tag, 'href'));
}
async function page(path, options) {
    const response = await fetch(base + path, { signal: AbortSignal.timeout(30000), ...options });
    return { response, html: await response.text() };
}

(async () => {
    for (const path of publicPaths) {
        const { response, html } = await page(path);
        assert.equal(response.status, 200, path);
        assert.match(html, /<title>[^<]+<\/title>/, path);
        assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${path}: one primary H1`);
        assert.ok(meta(html, 'description')[0], `${path}: description`);
        assert.deepEqual(canonical(html), [canonicalBase + (path === '/' ? '' : path)], `${path}: canonical`);
        assert.ok(meta(html, 'og:image')[0], `${path}: OG image`);
        assert.ok(meta(html, 'twitter:image')[0], `${path}: Twitter image`);
        assert.equal(meta(html, 'og:title')[0], meta(html, 'twitter:title')[0], `${path}: social title`);
        const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
            .map(match => JSON.parse(match[1]));
        assert.ok(schemas.length, `${path}: server schema`);
        const product = schemas.find(schema => schema['@type'] === 'Product');
        if (product) {
            assert.equal(product.url, canonical(html)[0], 'Product URL matches canonical');
            for (const offer of Array.isArray(product.offers) ? product.offers : [product.offers]) {
                assert.equal(offer.url, product.url, 'Offer URL matches product');
            }
            const faq = schemas.find(schema => schema['@type'] === 'FAQPage');
            for (const item of faq?.mainEntity || []) {
                assert.ok(html.includes(item.name), 'FAQ question is present');
            }
        }
        console.log(`PASS ${path}`);
    }
    for (const path of ['/search?q=ring', '/admin/login', '/cart', '/wishlist', '/live-prices']) {
        const { html } = await page(path);
        assert.ok(meta(html, 'robots').some(value => value.includes('noindex')), `${path}: noindex`);
        console.log(`PASS noindex ${path}`);
    }
    for (const path of ['/blog?page=999', '/blog?page=not-a-number', '/does-not-exist-seo-check']) {
        const { response, html } = await page(path, { headers: { 'User-Agent': 'Googlebot' } });
        assert.ok(response.status === 404 || meta(html, 'robots').some(value => value.includes('noindex')), `${path}: unavailable and not indexable`);
        console.log(`PASS invalid ${path}`);
    }
    for (const [path, destination] of [['/shop', '/silver-jewellery'], ['/search/ring', '/search?q=ring'], ['/silver-jewellery/anklet/chain-kolusu', '/silver-jewellery/anklets/chain-kolusu']]) {
        const { response } = await page(path, { redirect: 'manual' });
        assert.equal(response.status, 308, path);
        assert.ok(response.headers.get('location').endsWith(destination), path);
        console.log(`PASS redirect ${path}`);
    }
    const { html: robots } = await page('/robots.txt');
    assert.ok(!robots.includes('Disallow: /_next/'));
    assert.ok(robots.includes('OAI-SearchBot'));
    const { html: sitemap } = await page('/sitemap.xml');
    assert.ok(sitemap.includes('/daily-wear-silver-jewellery'));
    assert.ok(!sitemap.includes('/live-prices'));
    console.log('PASS robots and sitemap');
})().catch(error => { console.error(error); process.exitCode = 1; });
