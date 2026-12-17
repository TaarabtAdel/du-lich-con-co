import { ARTICLES, getArticleBySlug } from '../data/articles';
import { withBase } from '../utils/paths';

export function renderArticleDetailPage(slug: string): string {
  const article = getArticleBySlug(slug);

  if (!article) {
    return `
      <section class="article-detail-page">
        <h1 class="section-heading">Không tìm thấy bài viết</h1>
        <p class="detail-paragraph">
          Bài viết bạn đang tìm kiếm không tồn tại hoặc đã được di chuyển.
        </p>
        <a href="${withBase('/bai-viet/')}" class="btn-back-articles">← Quay lại danh sách bài viết</a>
      </section>
    `;
  }

  const sectionsHtml = article.sections
    .map((sec) => {
      const paragraphsHtml = sec.paragraphs
        .map((p) => `<p class="detail-paragraph">${p}</p>`)
        .join('');

      const pointsHtml = sec.points?.length
        ? `<ul class="detail-points">${sec.points.map((pt) => `<li>${pt}</li>`).join('')}</ul>`
        : '';

      const figureHtml = sec.image
        ? `
          <figure class="detail-figure">
            <img src="${withBase(sec.image)}" alt="${sec.imageCaption ?? sec.heading}" loading="lazy" />
            ${sec.imageCaption ? `<figcaption>${sec.imageCaption}</figcaption>` : ''}
          </figure>
        `
        : '';

      return `
        <section>
          <h3 class="detail-section-title">${sec.heading}</h3>
          ${paragraphsHtml}
          ${pointsHtml}
          ${figureHtml}
        </section>
      `;
    })
    .join('');

  const relatedArticles = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);
  const relatedHtml = relatedArticles
    .map(
      (rel) => `
        <li>
          <a href="${withBase(`/bai-viet/${rel.slug}/`)}">
            <span aria-hidden="true">▸</span>
            <span>${rel.title}</span>
          </a>
        </li>
      `
    )
    .join('');

  return `
    <article class="article-detail-page">
      <!-- Title bài viết -->
      <h1 class="section-heading">${article.title}</h1>

      <div class="detail-meta-bar">
        <span class="article-badge">${article.category}</span>
        <span>Ngày đăng: ${article.publishedAt}</span>
        <span>• ${article.readTime}</span>
      </div>

      <!-- Ảnh + Nội dung phụ (tương tự phần giới thiệu Trang chủ) -->
      <div class="detail-lead-box">
        <img
          src="${withBase(article.image)}"
          alt="${article.imageAlt}"
          class="detail-lead-img"
        />
        <p class="detail-subtitle">${article.subtitle}</p>
      </div>

      <!-- Nội dung chính chi tiết -->
      <div class="detail-body">
        ${sectionsHtml}
      </div>

      <!-- Bài viết liên quan -->
      <div class="related-box">
        <h3 class="related-box-title">Bài viết khác về Đảo Cồn Cỏ</h3>
        <ul class="related-links">
          ${relatedHtml}
        </ul>
      </div>

      <div class="detail-footer-nav">
        <a href="${withBase('/bai-viet/')}" class="btn-back-articles">
          <span aria-hidden="true">←</span>
          <span>Quay lại</span>
        </a>
        <a href="${withBase('/')}" class="btn-back-articles">
          <span>Xem lịch trình Tour</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  `;
}
