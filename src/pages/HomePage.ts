import { HOME_INTRO, ITINERARY_DAYS } from '../data/tour';
import { withBase } from '../utils/paths';

export function renderHomePage(): string {
  const daysHtml = ITINERARY_DAYS.map((day) => {
    const stepsHtml = day.steps
      .map(
        (step) => `
          <li class="timeline-item">
            <span class="timeline-time">${step.time}</span>
            <div class="timeline-desc">${step.descriptionHtml}</div>
          </li>
        `
      )
      .join('');

    const photosHtml = day.photos
      .map(
        (photo) => `
          <figure class="itinerary-photo itinerary-photo--framed">
            <img src="${withBase(photo.src)}" alt="${photo.caption}" title="${photo.caption}" loading="lazy" />
          </figure>
        `
      )
      .join('');

    return `
      <div class="itinerary-day">
        <span class="day-badge">${day.badge}</span>
        <div class="itinerary-body">
          <ul class="timeline">
            ${stepsHtml}
          </ul>
          <div class="itinerary-gallery">
            ${photosHtml}
          </div>
        </div>
      </div>
    `;
  }).join('');

  return `
    <article class="home-page">
      <h1 class="section-heading">${HOME_INTRO.title}</h1>

      <div class="home-intro">
        <div class="home-intro-frame">
          <img
            src="${withBase(HOME_INTRO.image)}"
            alt="${HOME_INTRO.imageAlt}"
            class="home-intro-img"
          />
        </div>
        <p class="home-intro-text">${HOME_INTRO.paragraph}</p>
      </div>

      <section class="itinerary-section" aria-label="Chương trình tour Cồn Cỏ 2 ngày 1 đêm">
        <h2 class="section-heading section-heading--plain">
          <svg class="section-heading-icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-2 .9-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2zM7 12h3v3H7zm4 0h3v3h-3zm4 0h2v3h-2z"/>
          </svg>
          <span>Chương trình tour Cồn Cỏ 2 ngày 1 đêm</span>
        </h2>

        ${daysHtml}
      </section>
    </article>
  `;
}
