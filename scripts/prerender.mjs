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

const injectPageMeta = (template, { title, description, canonical, ogType = 'website', extraHead = '' }) => {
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
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
  );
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
  const { render, BLOG_POSTS, BLOG_AUTHOR, PAGE_META, SITE_DATA, countPostWords } = await import(
    pathToFileURL(ssrEntryPath).href
  );
  const template = fs.readFileSync(distHtmlPath, 'utf-8');

  if (!template.includes(marker)) {
    throw new Error(`Could not find ${marker} in ${distHtmlPath}`);
  }

  // 1. Pre-render Home (/)
  const homeHtml = render('home', null);
  writeRouteHtml(distHtmlPath, template.replace(marker, `<div id="root">${homeHtml}</div>`));
  console.log(`Pre-rendered / -> dist/index.html (${homeHtml.length} chars)`);

  // 2. Pre-render Blog index (/blog/)
  const blogIndexUrl = `${SITE_DATA.domain}/blog/`;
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
        author: { '@id': `${SITE_DATA.domain}/#person` },
        blogPost: BLOG_POSTS.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.title,
          url: `${SITE_DATA.domain}/blog/${post.slug}/`,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          description: post.metaDescription,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_DATA.domain}/` },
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
    extraHead: `    <script id="blog-index-jsonld" type="application/ld+json">${JSON.stringify(blogIndexJsonLd)}</script>`,
  });
  writeRouteHtml(
    path.join(distDir, 'blog', 'index.html'),
    blogIndexHead.replace(marker, `<div id="root">${blogIndexRendered}</div>`),
  );
  console.log(`Pre-rendered /blog/ -> dist/blog/index.html (${blogIndexRendered.length} chars)`);

  // 3. Pre-render every Blog article (/blog/<slug>/) with full SEO head & JSON-LD
  for (const post of BLOG_POSTS) {
    const articleUrl = `${SITE_DATA.domain}/blog/${post.slug}/`;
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
        image: `${SITE_DATA.domain}/assets/og-cover.jpg`,
        author: {
          '@type': 'Person',
          '@id': `${SITE_DATA.domain}/#person`,
          name: BLOG_AUTHOR.name,
          url: `${SITE_DATA.domain}/`,
        },
        publisher: {
          '@type': 'Person',
          '@id': `${SITE_DATA.domain}/#person`,
          name: SITE_DATA.name,
          url: `${SITE_DATA.domain}/`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_DATA.domain}/` },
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
      `    <script id="blog-jsonld" type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`,
    ].join('\n');

    const articleRendered = render('blog', post.slug);
    const articleHtml = injectPageMeta(template, {
      title: post.metaTitle,
      description: post.metaDescription,
      canonical: articleUrl,
      ogType: 'article',
      extraHead: articleExtraHead,
    }).replace(marker, `<div id="root">${articleRendered}</div>`);

    const outFile = path.join(distDir, 'blog', post.slug, 'index.html');
    writeRouteHtml(outFile, articleHtml);
    console.log(`Pre-rendered /blog/${post.slug}/ -> (${articleRendered.length} chars, ${words} words)`);
  }

  // 4. Auto-generate clean sitemap.xml (REAL clean URLs — zero # fragments!)
  const today = new Date().toISOString().slice(0, 10);
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">

  <url>
    <loc>${SITE_DATA.domain}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>

    <image:image>
      <image:loc>${SITE_DATA.domain}/assets/hero-portrait.webp</image:loc>
      <image:title>Sohail Shabbir — Full Stack Developer, AI Agents and Automation</image:title>
      <image:caption>Portrait of Sohail Shabbir (Dev Sohail), remote Full Stack Developer from Pakistan</image:caption>
    </image:image>

    <image:image>
      <image:loc>${SITE_DATA.domain}/assets/about-portrait.webp</image:loc>
      <image:title>About Sohail Shabbir — Full Stack and MERN Developer</image:title>
      <image:caption>Sohail Shabbir, Full Stack Developer and BS Software Engineering student at IUB</image:caption>
    </image:image>

    <image:image>
      <image:loc>${SITE_DATA.domain}/assets/og-cover.jpg</image:loc>
      <image:title>Sohail Shabbir — Full Stack Developer, AI Agents and Automation Portfolio</image:title>
    </image:image>

    <image:image>
      <image:loc>${SITE_DATA.domain}/assets/projects/dailyblogs.webp</image:loc>
      <image:title>DailyBlogs — MERN Stack Blogging Platform by Sohail Shabbir</image:title>
    </image:image>

    <image:image>
      <image:loc>${SITE_DATA.domain}/assets/projects/roombridge.webp</image:loc>
      <image:title>RoomBridge — Room and Hostel Finder by Sohail Shabbir</image:title>
    </image:image>

    <image:image>
      <image:loc>${SITE_DATA.domain}/assets/projects/blizon-portal.webp</image:loc>
      <image:title>Blizon Internal Portal — EOS and Team Platform</image:title>
    </image:image>
  </url>

  <url>
    <loc>${SITE_DATA.domain}/blog/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
${BLOG_POSTS.map(
  (post) => `
  <url>
    <loc>${SITE_DATA.domain}/blog/${post.slug}/</loc>
    <lastmod>${post.updatedAt}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>`,
).join('')}

</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf-8');

  // 5. Auto-generate RSS 2.0 feed for Google Discover, Bing, and feed readers
  const rssItems = BLOG_POSTS.map((post) => {
    const url = `${SITE_DATA.domain}/blog/${post.slug}/`;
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
    <link>${SITE_DATA.domain}/blog/</link>
    <atom:link href="${SITE_DATA.domain}/rss.xml" rel="self" type="application/rss+xml" />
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
