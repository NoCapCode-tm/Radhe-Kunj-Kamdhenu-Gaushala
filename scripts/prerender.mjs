import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = resolve(ROOT_DIR, 'dist');
const SSR_DIR = resolve(ROOT_DIR, 'dist-ssr');
const DOMAIN = 'https://radhekunjkamdhenugaushala.nocapcode.cloud';
const CNAME_HOST = 'radhekunjkamdhenugaushala.nocapcode.cloud';

const ROUTES = [
  '/',
  '/about',
  '/programs',
  '/gallery',
  '/transparency',
  '/donate',
  '/contact',
  '/privacy',
  '/terms',
  '/refund',
  '/404',
];

const SPA_RECOVERY_SCRIPT = `<script>(function(){var known=['/','/about','/programs','/gallery','/transparency','/donate','/contact','/privacy','/terms','/refund'];var raw=window.location.pathname.replace(/\\/+$/,'')||'/';var p=raw.replace(/\\.html$/i,'')||'/';if(p==='/index')p='/';if(known.indexOf(p)!==-1){try{window.sessionStorage.setItem('rk_spa_redirect',p+window.location.search+window.location.hash);}catch(e){}window.location.replace('/');}})();</script>`;

function ensureDirectory(filePath) {
  const dir = dirname(filePath);
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
}

async function runPrerenderSync() {
  const templatePath = resolve(DIST_DIR, 'index.html');
  if (!existsSync(templatePath)) {
    throw new Error('Missing dist/index.html. Run vite build before prerender sync.');
  }

  const templateHtml = readFileSync(templatePath, 'utf-8');
  const ssrEntryPath = existsSync(resolve(SSR_DIR, 'entry-server.mjs'))
    ? resolve(SSR_DIR, 'entry-server.mjs')
    : resolve(SSR_DIR, 'entry-server.js');

  const { render } = await import(pathToFileURL(ssrEntryPath).href);

  for (const route of ROUTES) {
    const { html: appHtml, helmet } = render(route);

    const headChunks = [
      helmet?.priority?.toString?.() || '',
      helmet?.title?.toString?.() || '',
      helmet?.meta?.toString?.() || '',
      helmet?.link?.toString?.() || '',
      helmet?.script?.toString?.() || '',
      route === '/404' ? SPA_RECOVERY_SCRIPT : '',
    ]
      .filter(Boolean)
      .join('\n    ');

    let finalHtml = templateHtml
      .replace('<!--app-head-->', headChunks)
      .replace('<div id="root"><!--app-html--></div>', `<div id="root" data-route="${route}">${appHtml}</div>`);

    const htmlAttrs = helmet?.htmlAttributes?.toString?.() || '';
    if (htmlAttrs && finalHtml.includes('<html lang="en">')) {
      finalHtml = finalHtml.replace('<html lang="en">', `<html ${htmlAttrs}>`);
    }

    if (route === '/') {
      writeFileSync(resolve(DIST_DIR, 'index.html'), finalHtml, 'utf-8');
    } else if (route === '/404') {
      writeFileSync(resolve(DIST_DIR, '404.html'), finalHtml, 'utf-8');
    } else {
      const cleanSlug = route.replace(/^\/+/, '');
      const htmlTarget = resolve(DIST_DIR, `${cleanSlug}.html`);
      const dirIndexTarget = resolve(DIST_DIR, cleanSlug, 'index.html');
      ensureDirectory(htmlTarget);
      ensureDirectory(dirIndexTarget);
      writeFileSync(htmlTarget, finalHtml, 'utf-8');
      writeFileSync(dirIndexTarget, finalHtml, 'utf-8');
    }
  }

  // Sync sitemap.xml with current build date
  const today = new Date().toISOString().slice(0, 10);
  const sitemapRoutes = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/about', priority: '0.9', changefreq: 'monthly' },
    { path: '/programs', priority: '0.95', changefreq: 'weekly' },
    { path: '/donate', priority: '0.9', changefreq: 'weekly' },
    { path: '/gallery', priority: '0.85', changefreq: 'weekly' },
    { path: '/transparency', priority: '0.9', changefreq: 'monthly' },
    { path: '/contact', priority: '0.85', changefreq: 'monthly' },
    { path: '/privacy', priority: '0.4', changefreq: 'yearly' },
    { path: '/terms', priority: '0.4', changefreq: 'yearly' },
    { path: '/refund', priority: '0.4', changefreq: 'yearly' },
  ];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapRoutes
  .map(
    (entry) => `  <url>
    <loc>${DOMAIN}${entry.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  writeFileSync(resolve(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');

  // Verify CNAME and .nojekyll exist in dist/
  writeFileSync(resolve(DIST_DIR, 'CNAME'), `${CNAME_HOST}\n`, 'utf-8');
  writeFileSync(resolve(DIST_DIR, '.nojekyll'), '', 'utf-8');

  // Clean up temporary SSR bundle
  if (existsSync(SSR_DIR)) {
    rmSync(SSR_DIR, { recursive: true, force: true });
  }

  console.log(
    `[sync:prerender] Prerendered & synced ${ROUTES.length} routes, 404.html, sitemap.xml, and CNAME in dist/`
  );
}

runPrerenderSync().catch((err) => {
  console.error('[sync:prerender] Failed:', err);
  process.exit(1);
});
