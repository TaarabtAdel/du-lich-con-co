import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const webDir = path.resolve(__dirname, '..');
const outDir = path.resolve(webDir, '..', 'phuoc-an-dmz-html');

function copyDirRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function rewriteRelativePaths(html, depth) {
  const prefix = depth === 0 ? './' : '../'.repeat(depth);

  return html
    // Normalize optional GitHub Pages base prefix first
    .replace(/(src|srcset|href)="\/du-lich-con-co\//g, '$1="/')
    .replace(/url\((['"]?)\/du-lich-con-co\/images\//g, 'url($1/images/')
    // Rewrite image paths (img src, picture source srcset, and inline background-image url)
    .replace(/(src|srcset)="\/images\//g, `$1="${prefix}images/`)
    .replace(/url\((['"]?)\/images\//g, `url($1${prefix}images/`)
    // Rewrite internal page links so both file:// and static hosting work
    .replace(/href="\/"/g, `href="${prefix}index.html"`)
    .replace(/href="\/bai-viet\/"/g, `href="${prefix}bai-viet/index.html"`)
    .replace(/href="\/bai-viet\/([^"/]+)\/"/g, `href="${prefix}bai-viet/$1/index.html"`);
}

function buildVanillaJs() {
  return `/**
 * Phước An DMZ – Du lịch Quảng Trị (Bản HTML/CSS/JS thuần)
 * Xử lý: Đồng bộ chiều cao fixed header, lọc danh mục bài viết,
 * validate & gửi thông tin đặt tour về phuocqt1989@gmail.com
 */
(function () {
  var SITE_EMAIL = 'phuocqt1989@gmail.com';
  var SITE_BRAND = 'Phước An DMZ';
  var HOTLINE_DISPLAY = '0911 212 246';
  var HOTLINE_HREF = 'tel:0911212246';

  function syncHeaderHeight() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    var height = Math.ceil(header.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--header-height', height + 'px');
  }

  function initArticleCategoryFilter() {
    var tabs = document.querySelectorAll('.category-tab');
    var cards = document.querySelectorAll('.article-card');
    if (!tabs.length || !cards.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var selected = tab.getAttribute('data-category') || 'Tất cả';
        tabs.forEach(function (t) {
          t.classList.toggle('is-active', t === tab);
        });
        cards.forEach(function (card) {
          var cardCat = card.getAttribute('data-category') || '';
          var visible = selected === 'Tất cả' || cardCat === selected;
          card.style.display = visible ? '' : 'none';
        });
      });
    });
  }

  function getTodayIso() {
    var now = new Date();
    var y = now.getFullYear();
    var m = String(now.getMonth() + 1).padStart(2, '0');
    var d = String(now.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  function formatViDate(isoDate) {
    var parts = isoDate.split('-');
    return parts.length === 3 ? parts[2] + '/' + parts[1] + '/' + parts[0] : isoDate;
  }

  function estimatePriceTier(guestCount) {
    if (guestCount <= 7) return '2.250.000 VNĐ/khách (Nhóm 3–7 khách)';
    if (guestCount <= 10) return '1.990.000 VNĐ/khách (Nhóm 8–10 khách)';
    if (guestCount <= 15) return '1.850.000 VNĐ/khách (Nhóm 11–15 khách)';
    if (guestCount <= 25) return '1.750.000 VNĐ/khách (Nhóm 16–25 khách)';
    return '1.650.000 VNĐ/khách (Nhóm 26–45 khách)';
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function initBookingForm() {
    var form = document.getElementById('booking-form');
    var feedback = document.getElementById('booking-feedback');
    var submitBtn = document.getElementById('btn-submit-tour');
    var dateInput = document.getElementById('departure-date-input');
    if (!form || !feedback || !submitBtn) return;

    var todayIso = getTodayIso();
    if (dateInput) {
      dateInput.min = todayIso;
      var syncDateState = function () {
        dateInput.classList.toggle('has-value', Boolean(dateInput.value));
      };
      syncDateState();
      dateInput.addEventListener('change', syncDateState);
      dateInput.addEventListener('input', syncDateState);
      form.addEventListener('reset', function () {
        window.setTimeout(syncDateState, 0);
      });
    }

    function setFieldError(fieldName, message) {
      var input = form.querySelector('[name="' + fieldName + '"]');
      var errEl = form.querySelector('[data-error-for="' + fieldName + '"]');
      if (input) input.classList.toggle('is-invalid', Boolean(message));
      if (errEl) errEl.textContent = message;
    }

    ['fullName', 'phone', 'guests', 'departureDate'].forEach(function (name) {
      var input = form.querySelector('[name="' + name + '"]');
      if (!input) return;
      var clear = function () {
        setFieldError(name, '');
      };
      input.addEventListener('input', clear);
      input.addEventListener('change', clear);
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      feedback.className = 'booking-feedback';
      feedback.textContent = '';

      var formData = new FormData(form);
      var fullName = String(formData.get('fullName') || '').trim();
      var phone = String(formData.get('phone') || '').trim();
      var guestsRaw = String(formData.get('guests') || '').trim();
      var departureDate = String(formData.get('departureDate') || '').trim();
      var notes = String(formData.get('notes') || '').trim();

      var isValid = true;

      if (!fullName) {
        setFieldError('fullName', 'Vui lòng nhập họ và tên.');
        isValid = false;
      } else if (fullName.length < 2) {
        setFieldError('fullName', 'Họ và tên cần tối thiểu 2 ký tự.');
        isValid = false;
      } else {
        setFieldError('fullName', '');
      }

      var cleanPhone = phone.replace(/[\\s.-]/g, '');
      if (!phone) {
        setFieldError('phone', 'Vui lòng nhập số điện thoại (Zalo).');
        isValid = false;
      } else if (!/^(0[35789]\\d{8}|\\+84[35789]\\d{8})$/.test(cleanPhone)) {
        setFieldError('phone', 'Số điện thoại VN chưa hợp lệ (VD: 0911212246).');
        isValid = false;
      } else {
        setFieldError('phone', '');
      }

      var guestCount = Number(guestsRaw);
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
        feedback.textContent =
          'Vui lòng kiểm tra lại các trường thông tin còn thiếu hoặc chưa hợp lệ.';
        return;
      }

      var formattedDate = formatViDate(departureDate);
      var priceEstimate = estimatePriceTier(guestCount);
      var subject = '[Đặt Tour Cồn Cỏ] ' + fullName + ' - ' + guestCount + ' khách (' + formattedDate + ')';
      var emailBody = [
        'Yêu cầu đặt Tour Khám Phá Đảo Cồn Cỏ 2 Ngày 1 Đêm',
        '- Họ và tên: ' + fullName,
        '- Số điện thoại (Zalo): ' + phone,
        '- Số lượng khách: ' + guestCount + ' khách',
        '- Mức giá tham khảo: ' + priceEstimate,
        '- Ngày khởi hành dự kiến: ' + formattedDate,
        '- Yêu cầu khác: ' + (notes || 'Không có'),
      ].join('\\n');

      var mailtoHref =
        'mailto:' +
        SITE_EMAIL +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(emailBody);

      var btnText = submitBtn.querySelector('span');
      submitBtn.disabled = true;
      if (btnText) btnText.textContent = 'ĐANG GỬI ĐĂNG KÝ...';

      fetch('https://formsubmit.co/ajax/' + SITE_EMAIL, {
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
          'Số lượng khách': guestCount + ' khách',
          'Mức giá tham khảo': priceEstimate,
          'Ngày khởi hành dự kiến': formattedDate,
          'Yêu cầu khác': notes || 'Không có',
          'Nguồn trang': window.location.href,
        }),
      })
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          feedback.className = 'booking-feedback is-success';
          feedback.innerHTML =
            '<strong>Đã gửi đăng ký thành công về ' +
            SITE_EMAIL +
            '!</strong><br/>Cảm ơn <strong>' +
            escapeHtml(fullName) +
            '</strong> đã đặt tour cho <strong>' +
            guestCount +
            ' khách</strong> (khởi hành ' +
            escapeHtml(formattedDate) +
            '). ' +
            SITE_BRAND +
            ' sẽ liên hệ qua Zalo/SĐT <strong>' +
            escapeHtml(phone) +
            '</strong> hoặc gọi nhanh <a href="' +
            HOTLINE_HREF +
            '" style="text-decoration:underline;font-weight:700">' +
            HOTLINE_DISPLAY +
            '</a>.';
          form.reset();
        })
        .catch(function () {
          feedback.className = 'booking-feedback is-error';
          feedback.innerHTML =
            'Không thể gửi tự động lúc này. Bạn vui lòng bấm <a href="' +
            mailtoHref +
            '" style="text-decoration:underline;font-weight:700;color:#961d1d">Gửi trực tiếp qua Email (' +
            SITE_EMAIL +
            ')</a> hoặc gọi Hotline <a href="' +
            HOTLINE_HREF +
            '" style="text-decoration:underline;font-weight:700;color:#961d1d">' +
            HOTLINE_DISPLAY +
            '</a>.';
        })
        .finally(function () {
          submitBtn.disabled = false;
          if (btnText) btnText.textContent = 'ĐẶT TOUR NGAY';
        });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncHeaderHeight();
    window.addEventListener('resize', syncHeaderHeight);
    initArticleCategoryFilter();
    initBookingForm();
  });
})();
`;
}

async function exportPureHtml() {
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(path.join(outDir, 'css'), { recursive: true });
  fs.mkdirSync(path.join(outDir, 'js'), { recursive: true });

  // 1. Copy readable, unminified CSS files & fix banner relative path
  for (const file of ['tokens.css', 'layout.css', 'pages.css']) {
    let css = fs.readFileSync(path.join(webDir, 'src', 'styles', file), 'utf-8');
    css = css.replace(/url\(['"]\/images\/([^'")]+)['"]\)/g, "url('../images/$1')");
    fs.writeFileSync(path.join(outDir, 'css', file), css, 'utf-8');
  }

  // 2. Write pure Vanilla JS
  fs.writeFileSync(path.join(outDir, 'js', 'main.js'), buildVanillaJs(), 'utf-8');

  // 3. Copy images & robots.txt
  copyDirRecursive(path.join(webDir, 'public', 'images'), path.join(outDir, 'images'));
  fs.copyFileSync(path.join(webDir, 'public', 'robots.txt'), path.join(outDir, 'robots.txt'));

  // 4. Render all HTML pages with relative paths & full SEO metadata
  const vite = await createServer({
    root: webDir,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
  });

  try {
    const { renderFullAppHtml, getSeoForRoute, parsePathname } = await vite.ssrLoadModule(
      '/src/renderApp.ts'
    );
    const { renderSeoHeadTags, SITE_ORIGIN } = await vite.ssrLoadModule('/src/seo/meta.ts');
    const { ARTICLES } = await vite.ssrLoadModule('/src/data/articles.ts');

    const routes = [
      { pathname: '/', depth: 0, priority: '1.0', changefreq: 'weekly', lastmod: '2026-12-16' },
      { pathname: '/bai-viet/', depth: 1, priority: '0.8', changefreq: 'weekly', lastmod: '2026-12-16' },
      ...ARTICLES.map((article) => ({
        pathname: `/bai-viet/${article.slug}/`,
        depth: 2,
        priority: '0.7',
        changefreq: 'monthly',
        lastmod: article.publishedAt.split('/').reverse().join('-'),
      })),
    ];

    for (const item of routes) {
      const prefix = item.depth === 0 ? './' : '../'.repeat(item.depth);
      const parsed = parsePathname(item.pathname);
      const seoMeta = getSeoForRoute(parsed);
      const seoHeadHtml = renderSeoHeadTags(seoMeta);
      const rawAppHtml = renderFullAppHtml(parsed);
      const appHtml = rewriteRelativePaths(rawAppHtml, item.depth);

      const fullHtml = `<!DOCTYPE html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
${seoHeadHtml}
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Charm:wght@700&family=Pattaya&family=Roboto:ital,wght@0,400;0,500;0,700;0,900;1,400&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="${prefix}css/tokens.css" />
    <link rel="stylesheet" href="${prefix}css/layout.css" />
    <link rel="stylesheet" href="${prefix}css/pages.css" />
  </head>
  <body>
    <div id="app">${appHtml}</div>
    <script src="${prefix}js/main.js"></script>
  </body>
</html>
`;

      const outPath =
        item.pathname === '/'
          ? path.join(outDir, 'index.html')
          : path.join(outDir, item.pathname.replace(/^\/|\/$/g, ''), 'index.html');

      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, fullHtml, 'utf-8');
      console.log(`Exported HTML: ${path.relative(outDir, outPath)}`);
    }

    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${SITE_ORIGIN}${r.pathname}</loc>
    <lastmod>${r.lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
    fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemapXml, 'utf-8');
    console.log('Exported: sitemap.xml');
  } finally {
    await vite.close();
  }
}

exportPureHtml().catch((err) => {
  console.error('Export pure HTML failed:', err);
  process.exit(1);
});
