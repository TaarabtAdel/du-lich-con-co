import { ARTICLES, type Article, type ArticleCategory } from '../data/articles';
import { withBase } from '../utils/paths';

const CATEGORIES: Array<'Tất cả' | ArticleCategory> = [
  'Tất cả',
  'Điểm tham quan',
  'Ẩm thực',
  'Trải nghiệm',
  'Kinh nghiệm',
];

function renderArticleCard(article: Article): string {
  const detailUrl = withBase(`/bai-viet/${article.slug}/`);
  return `
    <article class="article-card" data-category="${article.category}">
      <a href="${detailUrl}" aria-label="${article.title}">
        <img
          src="${withBase(article.image)}"
          alt="${article.imageAlt}"
          class="article-card-thumb"
          loading="lazy"
        />
      </a>
      <div class="article-card-content">
        <div class="article-meta">
          <span class="article-badge">${article.category}</span>
          <span>${article.publishedAt}</span>
          <span>• ${article.readTime}</span>
        </div>
        <h3 class="article-card-title">
          <a href="${detailUrl}">${article.title}</a>
        </h3>
        <p class="article-card-excerpt">${article.excerpt}</p>
        <a href="${detailUrl}" class="article-card-link">
          <span>Xem chi tiết bài viết</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  `;
}

export function renderArticlesPage(selectedCategory: 'Tất cả' | ArticleCategory = 'Tất cả'): string {
  const filtered =
    selectedCategory === 'Tất cả'
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === selectedCategory);

  const tabsHtml = CATEGORIES.map(
    (cat) => `
      <button
        type="button"
        class="category-tab ${cat === selectedCategory ? 'is-active' : ''}"
        data-category="${cat}"
      >
        ${cat}
      </button>
    `
  ).join('');

  return `
    <section class="articles-page" aria-label="Danh sách bài viết Du lịch Cồn Cỏ">
      <h1 class="section-heading">
        <svg class="section-heading-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
          <line x1="8" y1="7" x2="16" y2="7"/>
          <line x1="8" y1="11" x2="14" y2="11"/>
        </svg>
        <span>Bài viết &amp; Cẩm nang khám phá Đảo Cồn Cỏ</span>
      </h1>

      <div class="articles-toolbar">
        <div class="category-tabs" role="tablist" aria-label="Lọc bài viết theo chuyên mục">
          ${tabsHtml}
        </div>
      </div>

      <div class="articles-list" id="articles-list">
        ${filtered.map(renderArticleCard).join('')}
      </div>
    </section>
  `;
}

export function bindArticlesPage(slot: HTMLElement): void {
  const tabs = slot.querySelectorAll<HTMLButtonElement>('.category-tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const category = (tab.dataset.category ?? 'Tất cả') as 'Tất cả' | ArticleCategory;
      slot.innerHTML = renderArticlesPage(category);
      bindArticlesPage(slot);
    });
  });
}
