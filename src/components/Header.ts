import { SITE_INFO } from '../data/tour';
import { withBase } from '../utils/paths';

export type ActiveNav = 'home' | 'articles';

export function renderHeader(activeNav: ActiveNav): string {
  return `
    <header class="site-header">
      <div class="container header-inner">
        <a href="${withBase('/')}" class="brand-link" aria-label="${SITE_INFO.brandName} - Trang chủ">
          <span class="brand-logo-wrap">
            <img
              src="${withBase('/images/logo-phuoc-an.webp')}"
              alt="Logo ${SITE_INFO.brandName}"
              class="brand-logo"
            />
          </span>
          <span class="brand-text">
            <span class="brand-name">${SITE_INFO.brandName}</span>
            <span class="brand-tagline">${SITE_INFO.tagline}</span>
          </span>
        </a>

        <nav class="main-nav" aria-label="Điều hướng chính">
          <a
            href="${withBase('/')}"
            class="nav-link ${activeNav === 'home' ? 'is-active' : ''}"
            ${activeNav === 'home' ? 'aria-current="page"' : ''}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3l9-8z"/>
            </svg>
            <span>Trang chủ</span>
          </a>

          <a
            href="${withBase('/bai-viet/')}"
            class="nav-link ${activeNav === 'articles' ? 'is-active' : ''}"
            ${activeNav === 'articles' ? 'aria-current="page"' : ''}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
              <line x1="8" y1="7" x2="16" y2="7"/>
              <line x1="8" y1="11" x2="14" y2="11"/>
            </svg>
            <span>Bài viết</span>
          </a>
        </nav>

        <a href="${SITE_INFO.hotlineHref}" class="hotline-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/>
          </svg>
          <span>${SITE_INFO.hotlineDisplay}</span>
        </a>
      </div>
    </header>
  `;
}
