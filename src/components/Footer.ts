import { SITE_INFO } from '../data/tour';
import { withBase } from '../utils/paths';

export function renderFooter(): string {
  return `
    <footer class="site-footer">
      <div class="container footer-inner">
        <a href="${withBase('/')}" class="footer-brand" aria-label="${SITE_INFO.brandName}">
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

        <div class="footer-info">
          <p class="footer-company">${SITE_INFO.companyName}</p>
          <div class="footer-meta">
            <span class="footer-meta-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>
              </svg>
              <span>${SITE_INFO.address}</span>
            </span>

            <a href="mailto:${SITE_INFO.email}" class="footer-meta-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              <span>${SITE_INFO.email}</span>
            </a>

            <span class="footer-meta-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <circle cx="12" cy="12" r="10"/>
                <line x1="2" y1="12" x2="22" y2="12"/>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
              <span>${SITE_INFO.website}</span>
            </span>
          </div>
        </div>

        <div class="footer-actions">
          <a href="${SITE_INFO.zaloUrl}" target="_blank" rel="noopener noreferrer" class="footer-cta footer-cta--zalo">
            <span class="zalo-badge" aria-hidden="true">Zalo</span>
            <span>Zalo</span>
          </a>
          <a href="${SITE_INFO.messengerUrl}" target="_blank" rel="noopener noreferrer" class="footer-cta footer-cta--messenger">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.48 2 2 6.15 2 11.27c0 2.92 1.45 5.52 3.72 7.22V22l3.4-1.87c.91.25 1.87.39 2.88.39 5.52 0 10-4.15 10-9.25S17.52 2 12 2zm1 12.46-2.55-2.72-4.98 2.72 5.48-5.82 2.61 2.72 4.92-2.72-5.48 5.82z"/>
            </svg>
            <span>Messenger</span>
          </a>
          <a href="${SITE_INFO.hotlineHref}" class="footer-cta footer-cta--call">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/>
            </svg>
            <span>Gọi ngay</span>
          </a>
        </div>
      </div>
    </footer>
  `;
}
