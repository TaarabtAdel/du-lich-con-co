import { PRICE_TIERS, SITE_INFO, TOUR_EXCLUDED, TOUR_INCLUDED } from '../data/tour';

export function renderRightSidebar(): string {
  const priceRows = PRICE_TIERS.map(
    (tier) => `
      <tr>
        <td>
          <span class="price-group">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="#174c8c" aria-hidden="true">
              <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
            </svg>
            <span>${tier.groupSize}</span>
          </span>
        </td>
        <td class="price-amount">${tier.price}</td>
      </tr>
    `
  ).join('');

  const includedItems = TOUR_INCLUDED.map(
    (item) => `
      <li>
        <svg class="check-icon check-icon--green" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
        <span>${item}</span>
      </li>
    `
  ).join('');

  const excludedItems = TOUR_EXCLUDED.map(
    (item) => `
      <li>
        <svg class="check-icon check-icon--red" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
        <span>${item}</span>
      </li>
    `
  ).join('');

  return `
    <aside class="right-sidebar" aria-label="Bảng giá và đăng ký đặt tour">
      <!-- Cụm 1: Giá tour trọn gói + Giá tour bao gồm + Giá tour không bao gồm trong CÙNG 1 DIV -->
      <div class="sidebar-card sidebar-card--pricing-bundle">
        <div class="pricing-subbox pricing-subbox--table">
          <div class="sidebar-card-header sidebar-card-header--navy">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#f7d342" aria-hidden="true">
              <path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z"/>
            </svg>
            <span>Giá Tour trọn gói <small class="price-unit">(VNĐ/khách)</small></span>
          </div>

          <table class="price-table" aria-label="Bảng giá tour theo số lượng khách">
            <tbody>
              ${priceRows}
            </tbody>
          </table>
        </div>

        <div class="pricing-subbox pricing-subbox--included">
          <div class="pill-box-header pill-box-header--green">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true">
              <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-1.2 14.2L6.6 12l1.4-1.4 2.8 2.8 5.4-5.4 1.4 1.4-6.8 6.8z"/>
            </svg>
            <span>Giá tour bao gồm:</span>
          </div>
          <ul class="check-list">
            ${includedItems}
          </ul>
        </div>

        <div class="pricing-subbox pricing-subbox--excluded">
          <div class="pill-box-header pill-box-header--red">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true">
              <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm3.7 12.3-1.4 1.4L12 13.4l-2.3 2.3-1.4-1.4 2.3-2.3-2.3-2.3 1.4-1.4 2.3 2.3 2.3-2.3 1.4 1.4-2.3 2.3 2.3 2.3z"/>
            </svg>
            <span>Giá tour không bao gồm:</span>
          </div>
          <ul class="check-list">
            ${excludedItems}
          </ul>
        </div>
      </div>

      <!-- Cụm 2: Đăng ký đặt tour ngay -->
      <section class="sidebar-card sidebar-card--booking" id="dat-tour">
        <div class="sidebar-card-header sidebar-card-header--red">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
          <span>Đăng ký đặt tour ngay</span>
        </div>

        <form class="booking-form" id="booking-form" novalidate>
          <div class="form-field">
            <svg class="form-field-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v2h20v-2c0-3.3-6.7-5-10-5z"/>
            </svg>
            <input
              type="text"
              name="fullName"
              class="form-input"
              placeholder="Họ và tên *"
              autocomplete="name"
              required
            />
            <span class="field-error" data-error-for="fullName"></span>
          </div>

          <div class="form-field">
            <svg class="form-field-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/>
            </svg>
            <input
              type="tel"
              name="phone"
              class="form-input"
              placeholder="Số điện thoại (Zalo) *"
              autocomplete="tel"
              required
            />
            <span class="field-error" data-error-for="phone"></span>
          </div>

          <div class="form-field">
            <svg class="form-field-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
            </svg>
            <input
              type="number"
              name="guests"
              min="1"
              max="100"
              class="form-input"
              placeholder="Số lượng khách *"
              required
            />
            <span class="field-error" data-error-for="guests"></span>
          </div>

          <div class="form-field form-field--date">
            <svg class="form-field-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            <input
              type="date"
              name="departureDate"
              id="departure-date-input"
              class="form-input form-input--date"
              aria-label="Ngày khởi hành dự kiến"
              required
            />
            <span class="date-placeholder" id="date-placeholder">Ngày khởi hành dự kiến *</span>
            <span class="field-error" data-error-for="departureDate"></span>
          </div>

          <div class="form-field form-field--textarea">
            <svg class="form-field-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
            <textarea
              name="notes"
              class="form-textarea"
              placeholder="Yêu cầu khác (nếu có)"
            ></textarea>
          </div>

          <button type="submit" class="btn-submit-tour" id="btn-submit-tour">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
            </svg>
            <span>ĐẶT TOUR NGAY</span>
          </button>

          <div id="booking-feedback" class="booking-feedback" role="status" aria-live="polite"></div>
        </form>
      </section>
    </aside>
  `;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function estimatePriceTier(guestCount: number): string {
  if (guestCount <= 7) return '2.250.000 VNĐ/khách (Nhóm 3–7 khách)';
  if (guestCount <= 10) return '1.990.000 VNĐ/khách (Nhóm 8–10 khách)';
  if (guestCount <= 15) return '1.850.000 VNĐ/khách (Nhóm 11–15 khách)';
  if (guestCount <= 25) return '1.750.000 VNĐ/khách (Nhóm 16–25 khách)';
  return '1.650.000 VNĐ/khách (Nhóm 26–45 khách)';
}

function formatViDate(isoDate: string): string {
  const parts = isoDate.split('-');
  return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : isoDate;
}

export function bindBookingForm(root: ParentNode): void {
  const form = root.querySelector<HTMLFormElement>('#booking-form');
  const feedback = root.querySelector<HTMLDivElement>('#booking-feedback');
  const submitBtn = root.querySelector<HTMLButtonElement>('#btn-submit-tour');
  const dateInput = root.querySelector<HTMLInputElement>('#departure-date-input');
  if (!form || !feedback || !submitBtn) return;

  const todayIso = getTodayIso();
  if (dateInput) {
    dateInput.min = todayIso;
    const syncDateState = () => {
      dateInput.classList.toggle('has-value', Boolean(dateInput.value));
    };
    syncDateState();
    dateInput.addEventListener('change', syncDateState);
    dateInput.addEventListener('input', syncDateState);
    form.addEventListener('reset', () => {
      window.setTimeout(syncDateState, 0);
    });
  }

  const setFieldError = (fieldName: string, message: string) => {
    const input = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(
      `[name="${fieldName}"]`
    );
    const errEl = form.querySelector<HTMLElement>(`[data-error-for="${fieldName}"]`);
    if (input) input.classList.toggle('is-invalid', Boolean(message));
    if (errEl) errEl.textContent = message;
  };

  const clearFieldOnInput = (fieldName: string) => {
    const input = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(
      `[name="${fieldName}"]`
    );
    if (!input) return;
    const handler = () => setFieldError(fieldName, '');
    input.addEventListener('input', handler);
    input.addEventListener('change', handler);
  };

  ['fullName', 'phone', 'guests', 'departureDate'].forEach(clearFieldOnInput);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    feedback.className = 'booking-feedback';
    feedback.textContent = '';

    const formData = new FormData(form);
    const fullName = String(formData.get('fullName') ?? '').trim();
    const phone = String(formData.get('phone') ?? '').trim();
    const guestsRaw = String(formData.get('guests') ?? '').trim();
    const departureDate = String(formData.get('departureDate') ?? '').trim();
    const notes = String(formData.get('notes') ?? '').trim();

    let isValid = true;

    if (!fullName) {
      setFieldError('fullName', 'Vui lòng nhập họ và tên.');
      isValid = false;
    } else if (fullName.length < 2) {
      setFieldError('fullName', 'Họ và tên cần tối thiểu 2 ký tự.');
      isValid = false;
    } else {
      setFieldError('fullName', '');
    }

    const cleanPhone = phone.replace(/[\s.-]/g, '');
    if (!phone) {
      setFieldError('phone', 'Vui lòng nhập số điện thoại (Zalo).');
      isValid = false;
    } else if (!/^(0[35789]\d{8}|\+84[35789]\d{8})$/.test(cleanPhone)) {
      setFieldError('phone', 'Số điện thoại VN chưa hợp lệ (VD: 0911212246).');
      isValid = false;
    } else {
      setFieldError('phone', '');
    }

    const guestCount = Number(guestsRaw);
    if (!guestsRaw) {
      setFieldError('guests', 'Vui lòng nhập số lượng khách.');
      isValid = false;
    } else if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 100) {
      setFieldError('guests', 'Số lượng khách phải từ 1 đến 100 người.');
      isValid = false;
    } else {
      setFieldError('guests', '');
    }

    if (!departureDate) {
      setFieldError('departureDate', 'Vui lòng chọn ngày khởi hành dự kiến.');
      isValid = false;
    } else if (departureDate < todayIso) {
      setFieldError('departureDate', 'Ngày khởi hành không được ở trong quá khứ.');
      isValid = false;
    } else {
      setFieldError('departureDate', '');
    }

    if (!isValid) {
      feedback.className = 'booking-feedback is-error';
      feedback.textContent = 'Vui lòng kiểm tra lại các trường thông tin còn thiếu hoặc chưa hợp lệ.';
      return;
    }

    const formattedDate = formatViDate(departureDate);
    const priceEstimate = estimatePriceTier(guestCount);
    const subject = `[Đặt Tour Cồn Cỏ] ${fullName} - ${guestCount} khách (${formattedDate})`;
    const emailBody = [
      `Yêu cầu đặt Tour Khám Phá Đảo Cồn Cỏ 2 Ngày 1 Đêm`,
      `- Họ và tên: ${fullName}`,
      `- Số điện thoại (Zalo): ${phone}`,
      `- Số lượng khách: ${guestCount} khách`,
      `- Mức giá tham khảo: ${priceEstimate}`,
      `- Ngày khởi hành dự kiến: ${formattedDate}`,
      `- Yêu cầu khác: ${notes || 'Không có'}`,
      `- Trang đăng ký: ${window.location.href}`,
    ].join('\n');

    const mailtoHref = `mailto:${SITE_INFO.bookingEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;

    const btnTextEl = submitBtn.querySelector('span');
    submitBtn.disabled = true;
    if (btnTextEl) btnTextEl.textContent = 'ĐANG GỬI ĐĂNG KÝ...';

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${SITE_INFO.bookingEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: subject,
          _template: 'table',
          _captcha: 'false',
          'Họ và tên': fullName,
          'Số điện thoại (Zalo)': phone,
          'Số lượng khách': `${guestCount} khách`,
          'Mức giá tham khảo': priceEstimate,
          'Ngày khởi hành dự kiến': formattedDate,
          'Yêu cầu khác': notes || 'Không có',
          'Nguồn trang': window.location.href,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      feedback.className = 'booking-feedback is-success';
      feedback.innerHTML = `
        <strong>Đã gửi đăng ký thành công về ${SITE_INFO.bookingEmail}!</strong><br/>
        Cảm ơn <strong>${escapeHtml(fullName)}</strong> đã đặt tour cho <strong>${guestCount} khách</strong> (khởi hành ${escapeHtml(formattedDate)}).
        ${SITE_INFO.brandName} sẽ liên hệ qua Zalo/SĐT <strong>${escapeHtml(phone)}</strong> trong ít phút hoặc gọi nhanh <a href="${SITE_INFO.hotlineHref}" style="text-decoration:underline;font-weight:700">${SITE_INFO.hotlineDisplay}</a>.
      `;
      form.reset();
    } catch {
      feedback.className = 'booking-feedback is-error';
      feedback.innerHTML = `
        Không thể gửi tự động lúc này (do kết nối mạng). Bạn vui lòng bấm
        <a href="${mailtoHref}" style="text-decoration:underline;font-weight:700;color:#961d1d">Gửi trực tiếp qua Email (${SITE_INFO.bookingEmail})</a>
        hoặc gọi Hotline <a href="${SITE_INFO.hotlineHref}" style="text-decoration:underline;font-weight:700;color:#961d1d">${SITE_INFO.hotlineDisplay}</a>.
      `;
    } finally {
      submitBtn.disabled = false;
      if (btnTextEl) btnTextEl.textContent = 'ĐẶT TOUR NGAY';
    }
  });
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
