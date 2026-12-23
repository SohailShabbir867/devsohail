import { useEffect, useMemo, useState } from 'react';
import { FiArrowLeft, FiArrowRight, FiExternalLink } from 'react-icons/fi';
import CtaBanner from '../components/CtaBanner';
import { BLOG_AUTHOR, BLOG_POSTS, countPostWords } from '../data/blogs';
import { SITE_DATA, type PageRoute } from '../data/constants';

interface BlogPageProps {
  activeSlug?: string | null;
  onSelectPost: (slug: string | null) => void;
  onNavigate: (route: PageRoute) => void;
}

const formatDate = (iso: string) => {
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
};

const BlogPage = ({ activeSlug = null, onSelectPost, onNavigate }: BlogPageProps) => {
  const [selectedTag, setSelectedTag] = useState<'All' | string>('All');

  const activePost = useMemo(
    () => (activeSlug ? BLOG_POSTS.find((p) => p.slug === activeSlug) ?? null : null),
    [activeSlug],
  );

  // Dynamic per-article SEO metadata + JSON-LD (BlogPosting + BreadcrumbList + FAQPage)
  useEffect(() => {
    const existingScript = document.getElementById('blog-jsonld');
    if (existingScript) existingScript.remove();

    const setMeta = (selector: string, attr: 'content' | 'href', val: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, val);
    };

    if (!activePost) {
      setMeta('link[rel="canonical"]', 'href', `${SITE_DATA.domain}/blog/`);
      setMeta('meta[property="og:type"]', 'content', 'website');
      return;
    }

    const articleUrl = `${SITE_DATA.domain}/blog/${activePost.slug}/`;
    document.title = activePost.metaTitle;
    setMeta('meta[name="description"]', 'content', activePost.metaDescription);
    setMeta('meta[property="og:type"]', 'content', 'article');
    setMeta('meta[property="og:title"]', 'content', activePost.metaTitle);
    setMeta('meta[property="og:description"]', 'content', activePost.metaDescription);
    setMeta('meta[property="og:url"]', 'content', articleUrl);
    setMeta('meta[name="twitter:url"]', 'content', articleUrl);
    setMeta('meta[name="twitter:title"]', 'content', activePost.metaTitle);
    setMeta('meta[name="twitter:description"]', 'content', activePost.metaDescription);
    setMeta('link[rel="canonical"]', 'href', articleUrl);

    const words = countPostWords(activePost);
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'BlogPosting',
        '@id': `${articleUrl}#article`,
        headline: activePost.title,
        description: activePost.metaDescription,
        keywords: [activePost.primaryKeyword, ...activePost.secondaryKeywords].join(', '),
        articleSection: activePost.category,
        wordCount: words,
        datePublished: activePost.publishedAt,
        dateModified: activePost.updatedAt,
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
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_DATA.domain}/blog/` },
          { '@type': 'ListItem', position: 3, name: activePost.title, item: articleUrl },
        ],
      },
    ];

    if (activePost.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: activePost.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    const existingPageJsonLd = document.getElementById('page-jsonld');
    if (existingPageJsonLd?.textContent?.includes(`${articleUrl}#article`)) {
      return;
    }

    const script = document.createElement('script');
    script.id = 'blog-jsonld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
    document.head.appendChild(script);

    return () => {
      const cleanup = document.getElementById('blog-jsonld');
      if (cleanup) cleanup.remove();
    };
  }, [activePost]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))],
    [],
  );

  const visiblePosts = useMemo(
    () =>
      selectedTag === 'All'
        ? BLOG_POSTS
        : BLOG_POSTS.filter((post) => post.category === selectedTag),
    [selectedTag],
  );

  // ── SIMPLE, CLEAN ARTICLE READING VIEW (TEXT ONLY, NO CARDS OR IMAGES) ──
  if (activePost) {
    const wordCount = countPostWords(activePost);
    const currentIndex = BLOG_POSTS.findIndex((p) => p.slug === activePost.slug);
    const otherPost = BLOG_POSTS.find((_, i) => i !== currentIndex) ?? null;

    return (
      <>
        <article className="w-full bg-dark pb-20 pt-28 text-ink lg:pt-36">
          <div className="mx-auto max-w-3xl px-5 sm:px-6">
            <a
              href="/blog/"
              onClick={(event) => {
                event.preventDefault();
                onSelectPost(null);
              }}
              className="focus-ring inline-flex cursor-pointer items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent-text"
            >
              <FiArrowLeft size={14} aria-hidden="true" />
              Back to all articles
            </a>

            <header className="mt-8 border-b border-ink/10 pb-8">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-accent-text">
                {activePost.category}
              </p>

              <h1 className="mt-3 font-serif text-3xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
                {activePost.title}
              </h1>

              <p className="mt-4 text-sm text-muted">
                By <span className="font-medium text-ink">{BLOG_AUTHOR.name}</span> ·{' '}
                <time dateTime={activePost.publishedAt}>{formatDate(activePost.publishedAt)}</time>{' '}
                · {activePost.readingTime} · {wordCount.toLocaleString()} words
              </p>
            </header>

            {/* Simple readable paragraphs */}
            <div className="mt-10 space-y-6 text-[16.5px] leading-[1.85] text-soft">
              {activePost.intro.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 space-y-11">
              {activePost.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="font-serif text-2xl font-bold leading-snug tracking-tight text-ink sm:text-[1.7rem]">
                    {section.heading}
                  </h2>

                  <div className="mt-4 space-y-5 text-[16px] leading-[1.85] text-soft">
                    {section.paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  {section.bullets && (
                    <ul className="mt-5 list-disc space-y-2.5 pl-6 text-[15.5px] leading-[1.75] text-soft marker:text-[#FF014F]">
                      {section.bullets.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Plain FAQ section */}
            {activePost.faqs.length > 0 && (
              <section className="mt-14 border-t border-ink/10 pt-10">
                <h2 className="font-serif text-2xl font-bold tracking-tight text-ink sm:text-[1.7rem]">
                  Frequently Asked Questions
                </h2>
                <div className="mt-6 space-y-7">
                  {activePost.faqs.map((faq) => (
                    <div key={faq.question}>
                      <h3 className="font-serif text-lg font-bold leading-snug text-ink">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-[15.5px] leading-[1.8] text-soft">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* References & Simple Footer Links */}
            <footer className="mt-14 space-y-5 border-t border-ink/10 pt-8 text-sm text-muted">
              {activePost.sources && activePost.sources.length > 0 && (
                <p className="leading-relaxed">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink">
                    Sources:{' '}
                  </span>
                  {activePost.sources.map((src, i) => (
                    <span key={src.url}>
                      {i > 0 && ' · '}
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 underline decoration-ink/25 underline-offset-4 hover:text-accent-text"
                      >
                        {src.label}
                        <FiExternalLink size={11} aria-hidden="true" />
                      </a>
                    </span>
                  ))}
                </p>
              )}

              <p className="leading-relaxed">
                Have a question or want to discuss engineering architecture?{' '}
                <a
                  href="/contact/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="font-semibold text-accent-text underline underline-offset-4"
                >
                  Send a message
                </a>
                .
              </p>

              {otherPost && (
                <div className="pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    Read next
                  </p>
                  <a
                    href={`/blog/${otherPost.slug}/`}
                    onClick={(event) => {
                      event.preventDefault();
                      onSelectPost(otherPost.slug);
                    }}
                    className="focus-ring mt-1.5 inline-flex cursor-pointer items-center gap-2 text-left font-serif text-xl font-bold text-ink transition-colors hover:text-accent-text"
                  >
                    <span>{otherPost.title}</span>
                    <FiArrowRight size={17} aria-hidden="true" className="shrink-0" />
                  </a>
                </div>
              )}
            </footer>
          </div>
        </article>

        <CtaBanner onNavigate={onNavigate} />
      </>
    );
  }

  // ── SIMPLE TEXT-ONLY BLOG INDEX (NO CARDS, NO IMAGES, NO POST COMPOSER) ──
  return (
    <>
      <section className="w-full bg-dark pb-20 pt-28 text-ink lg:pt-36">
        <div className="mx-auto max-w-3xl px-5 sm:px-6">
          <header className="border-b border-ink/10 pb-10">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-accent-text">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF014F]" aria-hidden="true" />
              Blog
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              Technical notes &amp; <span className="italic text-accent-text">AI writing</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Simple, practical articles on MCP servers, AI agents, modern website
              development, and how AI is changing software engineering.
            </p>

            {/* Minimal inline text filter */}
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {categories.map((cat) => {
                const isActive = selectedTag === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedTag(cat)}
                    className={`focus-ring cursor-pointer border-b-2 pb-1 transition-colors ${
                      isActive
                        ? 'border-[#FF014F] font-semibold text-ink'
                        : 'border-transparent text-muted hover:text-ink'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </header>

          {/* Simple paragraph-style article list separated by thin hairlines */}
          <div className="divide-y divide-ink/10 border-b border-ink/10">
            {visiblePosts.map((post) => (
              <article
                key={post.slug}
                className="py-10"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  <span className="text-accent-text">{post.category}</span> ·{' '}
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> ·{' '}
                  {post.readingTime}
                </p>

                <h2 className="mt-3 font-serif text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl">
                  <a
                    href={`/blog/${post.slug}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectPost(post.slug);
                    }}
                    className="focus-ring transition-colors hover:text-accent-text"
                  >
                    {post.title}
                  </a>
                </h2>

                <p className="mt-3.5 text-[16px] leading-[1.8] text-soft">
                  {post.excerpt}
                </p>

                <a
                  href={`/blog/${post.slug}/`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectPost(post.slug);
                  }}
                  className="focus-ring mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent-text transition-all hover:gap-3"
                >
                  Read full article
                  <FiArrowRight size={15} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner onNavigate={onNavigate} />
    </>
  );
};

export default BlogPage;
