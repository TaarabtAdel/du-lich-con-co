import './styles/tokens.css';
import './styles/layout.css';
import './styles/pages.css';

import { renderHeader, type ActiveNav } from './components/Header';
import { bindBookingForm } from './components/RightSidebar';
import { bindArticlesPage } from './pages/ArticlesPage';
import { getSeoForRoute, parsePathname, renderFullAppHtml, renderPageSlotHtml, type ParsedRoute } from './renderApp';
import { toAbsoluteUrl, type PageSeoMeta } from './seo/meta';

function updateDocumentSeo(meta: PageSeoMeta): void {
  document.title = meta.title;

  const setMeta = (selector: string, attrName: string, attrValue: string, content: string) => {
    let el = document.head.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrValue);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', meta.description);
  setMeta('meta[name="keywords"]', 'name', 'keywords', meta.keywords);
  setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
  setMeta('meta[property="og:type"]', 'property', 'og:type', meta.ogType);
  setMeta('meta[property="og:image"]', 'property', 'og:image', meta.ogImage);
  setMeta('meta[property="og:url"]', 'property', 'og:url', toAbsoluteUrl(meta.canonicalPath));

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = toAbsoluteUrl(meta.canonicalPath);
}

function hydrateInteractivePage(route: ParsedRoute): void {
  const pageSlot = document.getElementById('page-slot');
  if (pageSlot && route.page === 'articles') {
    bindArticlesPage(pageSlot);
  }
}

function syncHeaderHeightVar(): number {
  const header = document.querySelector<HTMLElement>('.site-header');
  const height = header ? Math.ceil(header.getBoundingClientRect().height) : 60;
  document.documentElement.style.setProperty('--header-height', `${height}px`);
  return height;
}

function renderClientRoute(pathname: string, shouldScroll: boolean): void {
  const route = parsePathname(pathname);
  const headerMount = document.getElementById('header-mount');
  const pageSlot = document.getElementById('page-slot');
  if (!headerMount || !pageSlot) return;

  const activeNav: ActiveNav = route.page === 'home' ? 'home' : 'articles';
  headerMount.innerHTML = renderHeader(activeNav);
  pageSlot.innerHTML = renderPageSlotHtml(route);

  updateDocumentSeo(getSeoForRoute(route));
  hydrateInteractivePage(route);

  const headerHeight = syncHeaderHeightVar();

  if (shouldScroll) {
    if (route.page === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const cardTop = pageSlot.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
      window.scrollTo({ top: Math.max(0, cardTop), behavior: 'smooth' });
    }
  }
}

function setupClientNavigation(): void {
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const target = event.target as HTMLElement | null;
    const anchor = target?.closest<HTMLAnchorElement>('a[href]');
    if (!anchor) return;
    if (anchor.target && anchor.target !== '_self') return;

    const href = anchor.getAttribute('href');
    if (!href || !href.startsWith('/')) return;

    const url = new URL(href, window.location.origin);
    if (url.origin !== window.location.origin) return;

    event.preventDefault();
    if (url.pathname !== window.location.pathname) {
      window.history.pushState({}, '', url.pathname);
    }
    renderClientRoute(url.pathname, true);
  });

  window.addEventListener('popstate', () => {
    renderClientRoute(window.location.pathname, false);
  });
}

const appRoot = document.getElementById('app');
if (appRoot) {
  const initialRoute = parsePathname(window.location.pathname);
  const hasPrerenderedShell = Boolean(appRoot.querySelector('.site-shell'));

  if (!hasPrerenderedShell) {
    appRoot.innerHTML = renderFullAppHtml(initialRoute);
    updateDocumentSeo(getSeoForRoute(initialRoute));
  }

  bindBookingForm(appRoot);
  hydrateInteractivePage(initialRoute);
  setupClientNavigation();
  syncHeaderHeightVar();
  window.addEventListener('resize', syncHeaderHeightVar);
}
