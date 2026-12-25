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

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&bull;/g, '·')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&rsquo;/g, '’')
    .replace(/&copy;/g, '©')
    .replace(/&nbsp;/g, ' ');
}

/**
 * Generates clean, content-equivalent Markdown twins (`*.md`) from SSR `<main>`
 * markup so AI agents and readers discover identical canonical content via
 * `<link rel="alternate" type="text/markdown">` and `/.well-known/ai-catalog.json`.
 */
function buildMarkdownFromRenderedHtml(route, html, helmet) {
  const rawTitle = decodeEntities(
    (helmet?.title?.toString?.() || '').replace(/<[^>]+>/g, '').trim()
  );
  const canonicalUrl = route === '/' ? `${DOMAIN}/` : `${DOMAIN}${route}`;
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const mainBody = (mainMatch ? mainMatch[1] : html).replace(/<!--[\s\S]*?-->/g, '');

  const formatted = mainBody
    .replace(/<svg[\s\S]*?<\/svg>/gi, '')
    .replace(/<span[^>]*class="[^"]*plus[^"]*"[^>]*>[\s\S]*?<\/span>/gi, '')
    .replace(/<div[^>]*class="[^"]*placeholderBadge[^"]*"[^>]*>[\s\S]*?<\/div>/gi, '')
    .replace(/<button[^>]*>([\s\S]*?)<\/button>/gi, (_, inner) => {
      const clean = inner.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      return clean ? `\n### ${clean}\n\n` : '';
    })
    .replace(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, label) => {
      const cleanLabel = label.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      return cleanLabel ? `[${cleanLabel}](${href}) ` : '';
    })
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, '\n# $1\n\n')
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, '\n## $1\n\n')
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, '\n### $1\n\n')
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '- $1\n')
    .replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, '$1\n\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(section|article|div|nav|ol|ul)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n[ \t]+/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  const cleanText = decodeEntities(formatted);

  return `<!-- Canonical HTML: ${canonicalUrl} -->\n\n${rawTitle ? `> ${rawTitle}\n\n` : ''}${cleanText}\n`;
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
      writeFileSync(
        resolve(DIST_DIR, 'index.md'),
        buildMarkdownFromRenderedHtml(route, appHtml, helmet),
        'utf-8'
      );
    } else if (route === '/404') {
      writeFileSync(resolve(DIST_DIR, '404.html'), finalHtml, 'utf-8');
    } else {
      const cleanSlug = route.replace(/^\/+/, '');
      const htmlTarget = resolve(DIST_DIR, `${cleanSlug}.html`);
      const dirIndexTarget = resolve(DIST_DIR, cleanSlug, 'index.html');
      const mdTarget = resolve(DIST_DIR, `${cleanSlug}.md`);
      ensureDirectory(htmlTarget);
      ensureDirectory(dirIndexTarget);
      writeFileSync(htmlTarget, finalHtml, 'utf-8');
      writeFileSync(dirIndexTarget, finalHtml, 'utf-8');
      writeFileSync(mdTarget, buildMarkdownFromRenderedHtml(route, appHtml, helmet), 'utf-8');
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
    `[sync:prerender] Prerendered & synced ${ROUTES.length} routes, Markdown twins (*.md), 404.html, sitemap.xml, and CNAME in dist/`
  );
}

runPrerenderSync().catch((err) => {
  console.error('[sync:prerender] Failed:', err);
  process.exit(1);
});
