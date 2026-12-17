import { renderHeader, type ActiveNav } from './components/Header';
import { renderHeroBanner } from './components/HeroBanner';
import { renderRightSidebar } from './components/RightSidebar';
import { renderHighlightBlocks } from './components/HighlightBlocks';
import { renderFooter } from './components/Footer';
import { renderHomePage } from './pages/HomePage';
import { renderArticlesPage } from './pages/ArticlesPage';
import { renderArticleDetailPage } from './pages/ArticleDetailPage';
import {
  getArticleDetailSeo,
  getArticlesListSeo,
  getHomeSeo,
  type PageSeoMeta,
} from './seo/meta';
import { stripBase, withBase } from './utils/paths';

export interface ParsedRoute {
  page: 'home' | 'articles' | 'article-detail';
  slug?: string;
}

export function parsePathname(pathname: string): ParsedRoute {
  const withoutBase = stripBase(pathname);
  const clean = withoutBase.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '') {
    return { page: 'home' };
  }
  if (clean === '/bai-viet') {
    return { page: 'articles' };
  }
  const detailMatch = clean.match(/^\/bai-viet\/([^/]+)$/);
  if (detailMatch) {
    return { page: 'article-detail', slug: decodeURIComponent(detailMatch[1]) };
  }
  return { page: 'home' };
}

export function getSeoForRoute(route: ParsedRoute): PageSeoMeta {
  if (route.page === 'articles') {
    return getArticlesListSeo();
  }
  if (route.page === 'article-detail' && route.slug) {
    return getArticleDetailSeo(route.slug);
  }
  return getHomeSeo();
}

export function renderPageSlotHtml(route: ParsedRoute): string {
  if (route.page === 'articles') {
    return renderArticlesPage();
  }
  if (route.page === 'article-detail' && route.slug) {
    return renderArticleDetailPage(route.slug);
  }
  return renderHomePage();
}

function renderCornerLighthouseArt(): string {
  return `
    <div class="coastal-corner-art" aria-hidden="true">
      <img
        src="${withBase('/images/footer-lighthouse.webp')}"
        alt=""
        class="coastal-corner-img"
        loading="lazy"
      />
    </div>
  `;
}

export function renderFullAppHtml(route: ParsedRoute): string {
  const activeNav: ActiveNav = route.page === 'home' ? 'home' : 'articles';
  return `
    <div class="site-shell" data-prerendered-route="${route.page}">
      <div id="header-mount">${renderHeader(activeNav)}</div>
      ${renderHeroBanner()}
      <main class="main-wrapper">
        <div class="page-card">
          <div class="content-grid">
            <div class="left-column">
              <div id="page-slot" class="page-slot">${renderPageSlotHtml(route)}</div>
              ${renderHighlightBlocks()}
            </div>
            ${renderRightSidebar()}
          </div>
        </div>
        ${renderCornerLighthouseArt()}
      </main>
      ${renderFooter()}
    </div>
  `;
}
