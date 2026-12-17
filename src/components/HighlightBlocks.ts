import { getHighlightArticles } from '../data/articles';
import { withBase } from '../utils/paths';

function renderBlockIcon(icon: 'pin' | 'utensils' | 'camera'): string {
  if (icon === 'pin') {
    return `
      <svg width="17" height="17" viewBox="0 0 24 24" fill="#2e9b3f" aria-hidden="true">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>
      </svg>
    `;
  }
  if (icon === 'utensils') {
    return `
      <svg width="17" height="17" viewBox="0 0 24 24" fill="#3a8d2c" aria-hidden="true">
        <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/>
      </svg>
    `;
  }
  return `
    <svg width="17" height="17" viewBox="0 0 24 24" fill="#1e824c" aria-hidden="true">
      <circle cx="12" cy="13" r="3.2"/>
      <path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>
    </svg>
  `;
}

export function renderHighlightBlocks(): string {
  const articles = getHighlightArticles();

  const cardsHtml = articles
    .map((article) => {
      const cfg = article.highlightBlock!;
      const detailUrl = withBase(`/bai-viet/${article.slug}/`);
      const bulletsHtml = article.shortBullets.map((item) => `<li>${item}</li>`).join('');

      return `
        <a
          href="${detailUrl}"
          class="highlight-card ${cfg.stacked ? 'highlight-card--stacked' : ''}"
          aria-label="Xem bài viết ${article.title}"
        >
          <div class="highlight-card-head highlight-card-head--${cfg.theme}">
            <span class="highlight-card-head-title">
              ${renderBlockIcon(cfg.icon)}
              <span>${cfg.cardTitle}</span>
            </span>
          </div>

          <div class="highlight-card-body">
            <div class="highlight-media-row">
              <div class="highlight-thumb-link">
                <img
                  src="${withBase(article.image)}"
                  alt="${article.imageAlt}"
                  class="highlight-thumb"
                  loading="lazy"
                />
              </div>
              <ul class="highlight-list">
                ${bulletsHtml}
              </ul>
            </div>
          </div>
        </a>
      `;
    })
    .join('');

  return `
    <section class="highlights-section" aria-label="Bài viết nổi bật về Đảo Cồn Cỏ">
      <div class="highlights-grid">
        ${cardsHtml}
      </div>
    </section>
  `;
}
