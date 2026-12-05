import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '..', 'dist');

function assert(condition, message) {
  if (!condition) {
    throw new Error(`SEO Verification Failed: ${message}`);
  }
}

async function verifySeo() {
  const html = await fs.readFile(path.join(distDir, 'index.html'), 'utf-8');
  const cname = (await fs.readFile(path.join(distDir, 'CNAME'), 'utf-8')).trim();
  const robots = await fs.readFile(path.join(distDir, 'robots.txt'), 'utf-8');
  const sitemap = await fs.readFile(path.join(distDir, 'sitemap.xml'), 'utf-8');
  const llms = await fs.readFile(path.join(distDir, 'llms.txt'), 'utf-8');

  // 1. CNAME verification
  assert(
    cname === 'lishishishowroom.nocapcode.cloud',
    `Expected CNAME "lishishishowroom.nocapcode.cloud", got "${cname}"`
  );

  // 2. Head & Meta checks
  assert(/<title>.*Lishishi Showroom.*<\/title>/i.test(html), 'Missing or invalid <title> tag.');
  assert(
    /<meta[^>]+name=["']description["'][^>]+content=["'][^"']{70,}["']/i.test(html),
    'Meta description missing or too short (<70 chars).'
  );
  assert(
    /<link[^>]+rel=["']canonical["'][^>]+href=["']https:\/\/lishishishowroom\.nocapcode\.cloud\/["']/i.test(
      html
    ),
    'Canonical link does not point to https://lishishishowroom.nocapcode.cloud/.'
  );
  assert(/property=["']og:title["']/i.test(html), 'Missing og:title metadata.');
  assert(/property=["']og:image["']/i.test(html), 'Missing og:image metadata.');
  assert(/name=["']twitter:card["']/i.test(html), 'Missing twitter:card metadata.');

  // 3. Pre-rendered SSR HTML checks (zero JS gap)
  assert(!html.includes('<!--app-html-->'), 'SSR placeholder <!--app-html--> was not replaced.');
  assert(/<main[\s>]/i.test(html), 'Missing <main> semantic landmark in prerendered HTML.');
  assert(/<footer[\s>]/i.test(html), 'Missing <footer> semantic landmark in prerendered HTML.');

  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  assert(h1Matches.length === 1, `Expected exactly 1 <h1> tag, found ${h1Matches.length}.`);

  // Ensure key social & website links exist in rendered HTML
  assert(
    html.includes('https://www.linkedin.com/company/lishishi-showroom/'),
    'Company LinkedIn URL missing from rendered HTML.'
  );
  assert(
    html.includes('https://www.instagram.com/lishishishowroom/'),
    'Instagram URL missing from rendered HTML.'
  );
  assert(
    html.includes('https://www.linkedin.com/in/haie-jung-yoon-451798151/'),
    'Founder LinkedIn URL missing from rendered HTML.'
  );

  // 4. Schema.org JSON-LD validation
  const ldMatch = html.match(
    /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i
  );
  assert(ldMatch && ldMatch[1], 'Missing <script type="application/ld+json"> block.');

  const parsedSchema = JSON.parse(ldMatch[1]);
  assert(parsedSchema['@context'] === 'https://schema.org', 'JSON-LD @context must be https://schema.org.');
  assert(Array.isArray(parsedSchema['@graph']), 'JSON-LD must contain @graph array.');

  const types = new Set(
    parsedSchema['@graph'].flatMap((node) =>
      Array.isArray(node['@type']) ? node['@type'] : [node['@type']]
    )
  );
  for (const requiredType of ['Organization', 'LocalBusiness', 'Person', 'WebSite', 'WebPage', 'BreadcrumbList']) {
    assert(types.has(requiredType), `JSON-LD @graph missing required type "${requiredType}".`);
  }
  for (const deprecatedType of ['HowTo', 'SpecialAnnouncement', 'CourseInfo', 'VehicleListing']) {
    assert(!types.has(deprecatedType), `Deprecated Schema type "${deprecatedType}" found.`);
  }

  // 5. Crawl & discovery files check
  assert(robots.includes('Sitemap: https://lishishishowroom.nocapcode.cloud/sitemap.xml'), 'robots.txt missing Sitemap.');
  assert(sitemap.includes('https://lishishishowroom.nocapcode.cloud/'), 'sitemap.xml missing canonical loc.');
  assert(llms.includes('Lishishi Showroom'), 'llms.txt missing brand overview.');

  console.log('SEO, Schema.org JSON-LD (@graph), SSR parity, and CNAME verification passed.');
}

verifySeo().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
