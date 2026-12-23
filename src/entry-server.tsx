import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import type { PageRoute } from './data/constants';

export { BLOG_POSTS, BLOG_AUTHOR, countPostWords } from './data/blogs';
export { PAGE_META, PORTFOLIO_PROJECTS, SITE_DATA, SOCIAL_LINKS } from './data/constants';

export function render(
  initialRoute: PageRoute = 'home',
  initialBlogSlug: string | null = null,
): string {
  return renderToString(
    <React.StrictMode>
      <App initialRoute={initialRoute} initialBlogSlug={initialBlogSlug} />
    </React.StrictMode>,
  );
}
