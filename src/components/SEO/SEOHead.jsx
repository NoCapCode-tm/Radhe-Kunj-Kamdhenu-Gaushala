import { Helmet, HelmetProvider } from 'react-helmet-async';
import { SITE_CONFIG } from '../../data/seoConfig.js';

export { Helmet, HelmetProvider };

function buildAbsoluteUrl(path = '/') {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized === '/') return `${SITE_CONFIG.domain}/`;
  return `${SITE_CONFIG.domain}${normalized.replace(/\/+$/, '')}`;
}

function buildMarkdownUrl(path = '/') {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const clean = normalized.replace(/\/+$/, '');
  if (!clean || clean === '/') return `${SITE_CONFIG.domain}/index.md`;
  return `${SITE_CONFIG.domain}${clean}.md`;
}

/**
 * Unified SEO + AEO + GEO + AXO + AIO + Schema + Breadcrumb + Script injector
 * built on react-helmet-async for SSR + client hydration sync.
 */
export function SEOHead({
  title,
  description,
  keywords,
  path = '/',
  pageType = 'WebPage',
  ogImage = SITE_CONFIG.defaultOgImage,
  ogImageAlt = 'Radhe Kunj Kamdhenu Gaushala — Cow Rescue, Shelter & Welfare in Nathdwara, Rajasthan',
  ogType = 'website',
  noindex = false,
  breadcrumbs = [],
  faqs = [],
  extraSchemas = [],
  scripts = [],
}) {
  const canonicalUrl = buildAbsoluteUrl(path);
  const markdownUrl = buildMarkdownUrl(path);
  const fullTitle = title || `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`;
  const robotsContent = noindex
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  const ngoSchema = {
    '@type': ['NGO', 'NonprofitOrganization'],
    '@id': `${SITE_CONFIG.domain}/#organization`,
    name: SITE_CONFIG.brandName,
    legalName: SITE_CONFIG.brandName,
    alternateName: ['Radhe Kunj', 'Radhe Kunj Kamdhenu Gaushala & Cow Welfare Trust'],
    url: `${SITE_CONFIG.domain}/`,
    ...(SITE_CONFIG.hasLiveOgImage ? { image: SITE_CONFIG.defaultOgImage } : {}),
    slogan: SITE_CONFIG.tagline,
    foundingDate: SITE_CONFIG.incorporationDate,
    foundingLocation: {
      '@type': 'Place',
      name: SITE_CONFIG.addressLine,
    },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Rajsamand District, Rajasthan, India',
    },
    knowsAbout: [
      'Cow Rescue & Rehabilitation',
      'Gaushala Sanctuary Operations',
      'Daily Cattle Fodder Seva',
      'Veterinary Medical Treatment for Cattle',
      'Section 8 Not-for-Profit Governance in India',
    ],
    nonprofitStatus: 'Section 8 Not-for-Profit Private Limited Company (India)',
    identifier: {
      '@type': 'PropertyValue',
      name: 'Corporate Identification Number (CIN)',
      value: SITE_CONFIG.cin,
    },
    description:
      'Registered Section 8 not-for-profit cow welfare sanctuary in Nathdwara, Rajsamand District, Rajasthan supporting rescue operations, daily fodder seva, medical care, and lifelong cow shelter.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Nathdwara',
      addressLocality: SITE_CONFIG.city,
      addressRegion: SITE_CONFIG.region,
      addressCountry: 'IN',
    },
    founder: SITE_CONFIG.directors.map((d) => ({
      '@type': 'Person',
      name: d.name,
      jobTitle: d.role,
    })),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: '24/7 Emergency Rescue & Sanctuary Inquiries',
      telephone: SITE_CONFIG.phoneDisplay,
      email: SITE_CONFIG.email,
      availableLanguage: ['English', 'Hindi'],
      hoursAvailable: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
      },
    },
  };

  const sanctuarySchema = {
    '@type': 'AnimalShelter',
    '@id': `${SITE_CONFIG.domain}/#sanctuary`,
    name: SITE_CONFIG.brandName,
    url: `${SITE_CONFIG.domain}/`,
    ...(SITE_CONFIG.hasLiveOgImage ? { image: SITE_CONFIG.defaultOgImage } : {}),
    telephone: SITE_CONFIG.phoneDisplay,
    email: SITE_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Nathdwara',
      addressLocality: SITE_CONFIG.city,
      addressRegion: SITE_CONFIG.region,
      addressCountry: 'IN',
    },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Rajsamand District & Rajasthan, India',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '07:00',
        closes: '11:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '16:00',
        closes: '18:30',
      },
    ],
  };

  const websiteSchema = {
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.domain}/#website`,
    url: `${SITE_CONFIG.domain}/`,
    name: SITE_CONFIG.brandName,
    description: SITE_CONFIG.tagline,
    publisher: { '@id': `${SITE_CONFIG.domain}/#organization` },
    inLanguage: 'en',
  };

  const webPageSchema = {
    '@type': pageType,
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: fullTitle,
    description,
    datePublished: SITE_CONFIG.incorporationDate,
    dateModified: SITE_CONFIG.lastUpdated,
    isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
    about: { '@id': `${SITE_CONFIG.domain}/#organization` },
    inLanguage: 'en',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '[data-aeo-answer]'],
    },
  };

  const graph = [ngoSchema, sanctuarySchema, websiteSchema, webPageSchema];

  if (breadcrumbs && breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: buildAbsoluteUrl(crumb.path),
      })),
    });
  }

  if (faqs && faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  if (Array.isArray(extraSchemas) && extraSchemas.length > 0) {
    extraSchemas.forEach((schemaItem) => {
      if (schemaItem && typeof schemaItem === 'object') {
        graph.push(schemaItem);
      }
    });
  }

  const structuredDataPayload = {
    '@context': 'https://schema.org',
    '@graph': graph,
  };

  return (
    <Helmet prioritizeSeoTags>
      <html lang="en" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords ? <meta name="keywords" content={keywords} /> : null}
      <meta name="author" content={SITE_CONFIG.brandName} />
      <meta name="robots" content={robotsContent} />
      <meta name="googlebot" content={robotsContent} />
      <meta name="referrer" content="strict-origin-when-cross-origin" />
      <meta name="geo.region" content="IN-RJ" />
      <meta name="geo.placename" content="Nathdwara, Rajsamand District, Rajasthan, India" />

      {/* Canonical & International Hreflang (omitted on noindex pages like 404) */}
      {!noindex ? <link rel="canonical" href={canonicalUrl} /> : null}
      {!noindex ? <link rel="alternate" hrefLang="en" href={canonicalUrl} /> : null}
      {!noindex ? <link rel="alternate" hrefLang="x-default" href={canonicalUrl} /> : null}

      {/* AXO / AIO / GEO Machine-Readable Markdown & Catalog Discovery */}
      {!noindex ? (
        <link
          rel="alternate"
          type="text/markdown"
          title={`${fullTitle} (Markdown)`}
          href={markdownUrl}
        />
      ) : null}
      <link
        rel="ai-catalog"
        type="application/json"
        title="Radhe Kunj Kamdhenu Gaushala Agentic Resource Catalog"
        href={`${SITE_CONFIG.domain}/.well-known/ai-catalog.json`}
      />
      <link
        rel="alternate"
        type="text/plain"
        title="Radhe Kunj Kamdhenu Gaushala LLM Sanctuary Knowledge"
        href={`${SITE_CONFIG.domain}/llms.txt`}
      />

      {/* Open Graph Snippets */}
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={SITE_CONFIG.brandName} />
      <meta property="og:locale" content={SITE_CONFIG.locale} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={ogImageAlt} />

      {/* Twitter Card Snippets */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={ogImageAlt} />

      {/* Rich Snippets JSON-LD Graph */}
      <script type="application/ld+json">{JSON.stringify(structuredDataPayload)}</script>

      {/* Optional Async/Defer Route Scripts */}
      {scripts.map((scriptCfg, index) => (
        <script
          key={scriptCfg.id || scriptCfg.src || `seo-script-${index}`}
          src={scriptCfg.src}
          type={scriptCfg.type || 'text/javascript'}
          async={scriptCfg.async ?? true}
          defer={scriptCfg.defer ?? false}
          crossOrigin={scriptCfg.crossOrigin}
        />
      ))}
    </Helmet>
  );
}
