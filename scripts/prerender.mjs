import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const distHtmlPath = path.join(distDir, 'index.html');
const ssrDir = path.join(rootDir, '.ssr');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');
const marker = '<div id="root"></div>';

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const escapeXml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const replaceTag = (html, regex, replacement) =>
  regex.test(html) ? html.replace(regex, replacement) : html;

const injectPageMeta = (
  template,
  {
    title,
    description,
    canonical,
    ogType = 'website',
    jsonLd = null,
    stripHomeOnly = true,
    extraHead = '',
  },
) => {
  let out = template;
  out = replaceTag(out, /<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  out = replaceTag(
    out,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  );
  out = replaceTag(
    out,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`,
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:url" content="${escapeHtml(canonical)}" />`,
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
  );

  if (stripHomeOnly) {
    out = out.replace(
      /\s*<!-- home-profile-og:start -->[\s\S]*?<!-- home-profile-og:end -->/i,
      '',
    );
    out = out.replace(
      /\s*<!-- home-lcp-preload:start -->[\s\S]*?<!-- home-lcp-preload:end -->/i,
      '',
    );
  }

  if (jsonLd) {
    const jsonScript = `<script id="page-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;
    out = replaceTag(
      out,
      /<script\s+id="page-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
      jsonScript,
    );
  }

  if (extraHead) {
    out = out.replace('</head>', `${extraHead}\n  </head>`);
  }
  return out;
};

const writeRouteHtml = (outPath, html) => {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf-8');
};

try {
  const {
    render,
    BLOG_POSTS,
    BLOG_AUTHOR,
    PAGE_META,
    PORTFOLIO_PROJECTS,
    SITE_DATA,
    SOCIAL_LINKS,
    countPostWords,
  } = await import(pathToFileURL(ssrEntryPath).href);
  const template = fs.readFileSync(distHtmlPath, 'utf-8');

  if (!template.includes(marker)) {
    throw new Error(`Could not find ${marker} in ${distHtmlPath}`);
  }

  const domain = SITE_DATA.domain;
  const today = new Date().toISOString().slice(0, 10);

  const sharedPersonRef = { '@id': `${domain}/#person` };
  const sharedWebsiteRef = { '@id': `${domain}/#website` };

  const sharedPersonEntity = {
    '@type': 'Person',
    '@id': `${domain}/#person`,
    name: SITE_DATA.name,
    alternateName: ['Dev Sohail', 'Sohail IUB'],
    url: `${domain}/`,
    image: {
      '@type': 'ImageObject',
      url: `${domain}/assets/hero-portrait.webp`,
      width: 516,
      height: 483,
    },
    sameAs: [
      SOCIAL_LINKS.github,
      SOCIAL_LINKS.linkedin,
      SITE_DATA.blogSite,
      SOCIAL_LINKS.instagram,
      SOCIAL_LINKS.facebook,
      SOCIAL_LINKS.tiktok,
    ],
    jobTitle: SITE_DATA.jobTitle,
    email: SITE_DATA.email,
    telephone: '+923291729925',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Rahim Yar Khan',
      addressRegion: 'Punjab',
      addressCountry: 'PK',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'The Islamia University of Bahawalpur',
      alternateName: 'IUB',
      url: 'https://www.iub.edu.pk/',
    },
    nationality: {
      '@type': 'Country',
      name: 'Pakistan',
    },
  };

  const sharedWebsiteEntity = {
    '@type': 'WebSite',
    '@id': `${domain}/#website`,
    url: `${domain}/`,
    name: 'Sohail Shabbir — Full Stack Developer, AI Agents & Automation',
    description: PAGE_META.home.description,
    publisher: sharedPersonRef,
    inLanguage: 'en-US',
  };

  // 1. Pre-render Home (/)
  const homeHtml = render('home', null);
  writeRouteHtml(distHtmlPath, template.replace(marker, `<div id="root">${homeHtml}</div>`));
  console.log(`Pre-rendered / -> dist/index.html (${homeHtml.length} chars)`);

  // 2. Pre-render Work (/work/)
  const workUrl = `${domain}/work/`;
  const workJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${workUrl}#collection`,
        url: workUrl,
        name: PAGE_META.work.title,
        description: PAGE_META.work.description,
        inLanguage: 'en-US',
        isPartOf: sharedWebsiteRef,
        about: sharedPersonRef,
        mainEntity: {
          '@type': 'ItemList',
          name: 'Software Engineering & Full Stack Portfolio Projects',
          numberOfItems: PORTFOLIO_PROJECTS.length,
          itemListElement: PORTFOLIO_PROJECTS.map((project, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@type': 'WebApplication',
              name: project.title,
              url: project.live || workUrl,
              applicationCategory: 'DeveloperApplication',
              operatingSystem: 'Web',
              author: sharedPersonRef,
              description: project.description,
              ...(project.image ? { image: `${domain}${project.image}` } : {}),
            },
          })),
        },
      },
      sharedWebsiteEntity,
      sharedPersonEntity,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${domain}/` },
          { '@type': 'ListItem', position: 2, name: 'Work', item: workUrl },
        ],
      },
    ],
  };
  const workRendered = render('work', null);
  const workHead = injectPageMeta(template, {
    title: PAGE_META.work.title,
    description: PAGE_META.work.description,
    canonical: workUrl,
    ogType: 'website',
    jsonLd: workJsonLd,
    stripHomeOnly: true,
  });
  writeRouteHtml(
    path.join(distDir, 'work', 'index.html'),
    workHead.replace(marker, `<div id="root">${workRendered}</div>`),
  );
  console.log(`Pre-rendered /work/ -> dist/work/index.html (${workRendered.length} chars)`);

  // 3. Pre-render About (/about/)
  const aboutUrl = `${domain}/about/`;
  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${aboutUrl}#aboutpage`,
        url: aboutUrl,
        name: PAGE_META.about.title,
        description: PAGE_META.about.description,
        inLanguage: 'en-US',
        isPartOf: sharedWebsiteRef,
        mainEntity: sharedPersonRef,
      },
      sharedWebsiteEntity,
      sharedPersonEntity,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${domain}/` },
          { '@type': 'ListItem', position: 2, name: 'About', item: aboutUrl },
        ],
      },
    ],
  };
  const aboutRendered = render('about', null);
  const aboutHead = injectPageMeta(template, {
    title: PAGE_META.about.title,
    description: PAGE_META.about.description,
    canonical: aboutUrl,
    ogType: 'profile',
    jsonLd: aboutJsonLd,
    stripHomeOnly: true,
  });
  writeRouteHtml(
    path.join(distDir, 'about', 'index.html'),
    aboutHead.replace(marker, `<div id="root">${aboutRendered}</div>`),
  );
  console.log(`Pre-rendered /about/ -> dist/about/index.html (${aboutRendered.length} chars)`);

  // 4. Pre-render Contact (/contact/)
  const contactUrl = `${domain}/contact/`;
  const contactJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        '@id': `${contactUrl}#contactpage`,
        url: contactUrl,
        name: PAGE_META.contact.title,
        description: PAGE_META.contact.description,
        inLanguage: 'en-US',
        isPartOf: sharedWebsiteRef,
        mainEntity: sharedPersonRef,
      },
      sharedWebsiteEntity,
      sharedPersonEntity,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${domain}/` },
          { '@type': 'ListItem', position: 2, name: 'Contact', item: contactUrl },
        ],
      },
    ],
  };
  const contactRendered = render('contact', null);
  const contactHead = injectPageMeta(template, {
    title: PAGE_META.contact.title,
    description: PAGE_META.contact.description,
    canonical: contactUrl,
    ogType: 'website',
    jsonLd: contactJsonLd,
    stripHomeOnly: true,
  });
  writeRouteHtml(
    path.join(distDir, 'contact', 'index.html'),
    contactHead.replace(marker, `<div id="root">${contactRendered}</div>`),
  );
  console.log(`Pre-rendered /contact/ -> dist/contact/index.html (${contactRendered.length} chars)`);

  // 5. Pre-render Blog index (/blog/)
  const blogIndexUrl = `${domain}/blog/`;
  const blogIndexJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${blogIndexUrl}#blog`,
        url: blogIndexUrl,
        name: 'Sohail Shabbir — Engineering Blog',
        description: PAGE_META.blog.description,
        inLanguage: 'en-US',
        isPartOf: sharedWebsiteRef,
        author: sharedPersonRef,
        blogPost: BLOG_POSTS.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.title,
          url: `${domain}/blog/${post.slug}/`,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          description: post.metaDescription,
        })),
      },
      sharedWebsiteEntity,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${domain}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: blogIndexUrl },
        ],
      },
    ],
  };
  const blogIndexRendered = render('blog', null);
  const blogIndexHead = injectPageMeta(template, {
    title: PAGE_META.blog.title,
    description: PAGE_META.blog.description,
    canonical: blogIndexUrl,
    ogType: 'website',
    jsonLd: blogIndexJsonLd,
    stripHomeOnly: true,
  });
  writeRouteHtml(
    path.join(distDir, 'blog', 'index.html'),
    blogIndexHead.replace(marker, `<div id="root">${blogIndexRendered}</div>`),
  );
  console.log(`Pre-rendered /blog/ -> dist/blog/index.html (${blogIndexRendered.length} chars)`);

  // 6. Pre-render every Blog article (/blog/<slug>/) with full SEO head & clean JSON-LD
  for (const post of BLOG_POSTS) {
    const articleUrl = `${domain}/blog/${post.slug}/`;
    const words = countPostWords(post);
    const graph = [
      {
        '@type': 'BlogPosting',
        '@id': `${articleUrl}#article`,
        headline: post.title,
        description: post.metaDescription,
        keywords: [post.primaryKeyword, ...post.secondaryKeywords].join(', '),
        articleSection: post.category,
        wordCount: words,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        inLanguage: 'en-US',
        url: articleUrl,
        mainEntityOfPage: articleUrl,
        image: `${domain}/assets/og-cover.jpg`,
        author: {
          '@type': 'Person',
          '@id': `${domain}/#person`,
          name: BLOG_AUTHOR.name,
          url: `${domain}/`,
        },
        publisher: {
          '@type': 'Person',
          '@id': `${domain}/#person`,
          name: SITE_DATA.name,
          url: `${domain}/`,
        },
      },
      sharedWebsiteEntity,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${domain}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: blogIndexUrl },
          { '@type': 'ListItem', position: 3, name: post.title, item: articleUrl },
        ],
      },
    ];
    if (post.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: post.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      });
    }

    const articleExtraHead = [
      `    <meta property="article:published_time" content="${escapeHtml(post.publishedAt)}T00:00:00+05:00" />`,
      `    <meta property="article:modified_time" content="${escapeHtml(post.updatedAt)}T00:00:00+05:00" />`,
      `    <meta property="article:author" content="${escapeHtml(BLOG_AUTHOR.name)}" />`,
      `    <meta property="article:section" content="${escapeHtml(post.category)}" />`,
    ].join('\n');

    const articleRendered = render('blog', post.slug);
    const articleHtml = injectPageMeta(template, {
      title: post.metaTitle,
      description: post.metaDescription,
      canonical: articleUrl,
      ogType: 'article',
      jsonLd: { '@context': 'https://schema.org', '@graph': graph },
      stripHomeOnly: true,
      extraHead: articleExtraHead,
    }).replace(marker, `<div id="root">${articleRendered}</div>`);

    const outFile = path.join(distDir, 'blog', post.slug, 'index.html');
    writeRouteHtml(outFile, articleHtml);
    console.log(
      `Pre-rendered /blog/${post.slug}/ -> (${articleRendered.length} chars, ${words} words)`,
    );
  }

  // 7. Generate custom 404.html for GitHub Pages (noindex, clean UX, case-normalization redirect)
  const notFoundHtml = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Page Not Found | Sohail Shabbir — devsohail.tech</title>
    <meta name="robots" content="noindex, follow" />
    <link rel="icon" type="image/png" sizes="32x32" href="/assets/logo.png" />
    <script>
      (function () {
        var raw = window.location.pathname || '';
        var lower = raw.toLowerCase().replace(/\\/+$/, '');
        var routes = {
          '/work': '/work/',
          '/projects': '/work/',
          '/portfolio': '/work/',
          '/about': '/about/',
          '/contact': '/contact/',
          '/blog': '/blog/'
        };
        if (routes[lower] && raw !== routes[lower]) {
          window.location.replace(routes[lower] + window.location.search + window.location.hash);
        }
      })();
    </script>
    <style>
      :root { color-scheme: dark; }
      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        background: #08080b;
        color: #fafafc;
        font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
        padding: 24px;
      }
      main {
        max-width: 540px;
        text-align: center;
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 24px;
        padding: 40px 28px;
        background: #111116;
      }
      .code {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 12px;
        letter-spacing: 0.24em;
        text-transform: uppercase;
        color: #ff5c91;
        margin: 0 0 12px;
      }
      h1 {
        font-family: Georgia, serif;
        font-size: 36px;
        margin: 0 0 12px;
      }
      p {
        color: #b6b6c2;
        line-height: 1.6;
        margin: 0 0 28px;
      }
      nav {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 10px;
      }
      a {
        display: inline-flex;
        align-items: center;
        padding: 10px 20px;
        border-radius: 9999px;
        text-decoration: none;
        font-size: 14px;
        font-weight: 600;
        color: #fafafc;
        border: 1px solid rgba(255, 255, 255, 0.18);
      }
      a.primary {
        background: #d60044;
        border-color: #d60044;
        color: #ffffff;
      }
    </style>
  </head>
  <body>
    <main>
      <p class="code">Error 404</p>
      <h1>Page not found</h1>
      <p>The URL you requested doesn&apos;t exist on devsohail.tech. Jump back to one of the main sections below.</p>
      <nav aria-label="Recovery navigation">
        <a class="primary" href="/">Home</a>
        <a href="/work/">Work</a>
        <a href="/blog/">Blog</a>
        <a href="/about/">About</a>
        <a href="/contact/">Contact</a>
      </nav>
    </main>
  </body>
</html>
`;
  writeRouteHtml(path.join(distDir, '404.html'), notFoundHtml);
  console.log('Generated dist/404.html');

  // 8. Auto-generate clean sitemap.xml covering ALL indexable routes & accurate image mapping
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">

  <url>
    <loc>${domain}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>

    <image:image>
      <image:loc>${domain}/assets/avatar/sohail-intro-poster.webp</image:loc>
      <image:title>Sohail Shabbir — Full Stack Developer, AI Agents and Automation</image:title>
      <image:caption>3D avatar of Sohail Shabbir (Dev Sohail), remote Full Stack Developer from Pakistan</image:caption>
    </image:image>

    <image:image>
      <image:loc>${domain}/assets/about-portrait.webp</image:loc>
      <image:title>Sohail Shabbir at his studio desk</image:title>
      <image:caption>Sohail Shabbir, Full Stack Developer and BS Software Engineering student at IUB</image:caption>
    </image:image>

    <image:image>
      <image:loc>${domain}/assets/hero-portrait.webp</image:loc>
      <image:title>Sohail Shabbir — Full Stack and AI Engineer</image:title>
    </image:image>

    <image:image>
      <image:loc>${domain}/assets/og-cover.jpg</image:loc>
      <image:title>Sohail Shabbir — Full Stack Developer, AI Agents and Automation Portfolio</image:title>
    </image:image>
  </url>

  <url>
    <loc>${domain}/work/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>

    <image:image>
      <image:loc>${domain}/assets/projects/dailyblogs.webp</image:loc>
      <image:title>DailyBlogs — MERN Stack Blogging Platform by Sohail Shabbir</image:title>
    </image:image>

    <image:image>
      <image:loc>${domain}/assets/projects/roombridge.webp</image:loc>
      <image:title>RoomBridge — Room and Hostel Finder by Sohail Shabbir</image:title>
    </image:image>

    <image:image>
      <image:loc>${domain}/assets/projects/blizon-portal.webp</image:loc>
      <image:title>Blizon Internal Portal — EOS and Team Platform</image:title>
    </image:image>
  </url>

  <url>
    <loc>${domain}/about/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>

    <image:image>
      <image:loc>${domain}/assets/about-portrait.webp</image:loc>
      <image:title>About Sohail Shabbir — Full Stack and MERN Developer</image:title>
    </image:image>

    <image:image>
      <image:loc>${domain}/assets/avatar/speaking-b.webp</image:loc>
      <image:title>3D Avatar of Sohail Shabbir waving hello</image:title>
    </image:image>
  </url>

  <url>
    <loc>${domain}/contact/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <url>
    <loc>${domain}/blog/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
${BLOG_POSTS.map(
  (post) => `
  <url>
    <loc>${domain}/blog/${post.slug}/</loc>
    <lastmod>${post.updatedAt}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>`,
).join('')}

</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf-8');

  // 9. Auto-generate RSS 2.0 feed for Google Discover, Bing, and feed readers
  const rssItems = BLOG_POSTS.map((post) => {
    const url = `${domain}/blog/${post.slug}/`;
    const pubDate = new Date(`${post.publishedAt}T00:00:00Z`).toUTCString();
    return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(post.category)}</category>
      <description>${escapeXml(post.metaDescription)}</description>
    </item>`;
  }).join('\n');

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Sohail Shabbir — Engineering Blog</title>
    <link>${domain}/blog/</link>
    <atom:link href="${domain}/rss.xml" rel="self" type="application/rss+xml" />
    <description>${escapeXml(PAGE_META.blog.description)}</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${rssItems}
  </channel>
</rss>
`;
  fs.writeFileSync(path.join(distDir, 'rss.xml'), rssXml, 'utf-8');
  fs.writeFileSync(path.join(rootDir, 'public', 'rss.xml'), rssXml, 'utf-8');
  console.log('Generated clean sitemap.xml and rss.xml');
} finally {
  fs.rmSync(ssrDir, { recursive: true, force: true });
}
