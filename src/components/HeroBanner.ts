import { withBase } from '../utils/paths';

export function renderHeroBanner(): string {
  return `
    <section class="hero-banner" aria-label="Tour khám phá Cồn Cỏ hoang sơ 2 ngày 1 đêm">
      <div class="hero-media">
        <div
          class="hero-ambient-bg"
          style="background-image: url('${withBase('/images/banner-con-co.webp')}');"
          aria-hidden="true"
        ></div>
        <picture class="hero-picture">
          <source
            media="(max-width: 600px)"
            srcset="${withBase('/images/banner-con-co-mobile.webp')}"
            type="image/webp"
          />
          <source
            media="(max-width: 1024px)"
            srcset="${withBase('/images/banner-con-co-tablet.webp')}"
            type="image/webp"
          />
          <img
            src="${withBase('/images/banner-con-co.webp')}"
            alt="Tour khám phá Cồn Cỏ Hoang sơ 2 Ngày 1 đêm – Viên ngọc xanh của tỉnh Quảng Trị"
            class="hero-banner-img"
            width="1920"
            height="960"
            fetchpriority="high"
          />
        </picture>
      </div>

      <div class="hero-info-bar">
        <div class="container hero-info-list">
          <div class="hero-info-item">
            <svg class="hero-info-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>
            </svg>
            <div>
              <span class="hero-info-label">Khởi hành:</span>
              <span class="hero-info-value">Cảng Cửa Việt</span>
            </div>
          </div>

          <div class="hero-info-item">
            <svg class="hero-info-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20 21c-1.39 0-2.78-.47-4-1.32-2.44 1.71-5.56 1.71-8 0C6.78 20.53 5.39 21 4 21H2v2h2c1.38 0 2.74-.35 4-.99 2.52 1.29 5.48 1.29 8 0 1.26.65 2.62.99 4 .99h2v-2h-2zM3.95 19H4c1.6 0 3.02-.88 4-2 .98 1.12 2.4 2 4 2s3.02-.88 4-2c.98 1.12 2.4 2 4 2h.05l1.89-6.68c.08-.26.06-.54-.06-.78s-.34-.42-.6-.5L20 10.62V6c0-1.1-.9-2-2-2h-3V1H9v3H6c-1.1 0-2 .9-2 2v4.62l-1.29.42c-.26.08-.48.26-.6.5s-.15.52-.06.78L3.95 19zM6 6h12v3.97L12 8 6 9.97V6z"/>
            </svg>
            <div>
              <span class="hero-info-label">Phương tiện:</span>
              <span class="hero-info-value">Tàu cao tốc</span>
            </div>
          </div>

          <div class="hero-info-item">
            <svg class="hero-info-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-2 .9-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2zM7 12h5v5H7z"/>
            </svg>
            <div>
              <span class="hero-info-label">Thời gian:</span>
              <span class="hero-info-value">2 ngày 1 đêm</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
