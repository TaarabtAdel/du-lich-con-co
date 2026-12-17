import { ARTICLES, getArticleBySlug, type Article } from '../data/articles';
import { HOME_INTRO, PRICE_TIERS, SITE_INFO } from '../data/tour';
import { withBase } from '../utils/paths';

export const SITE_ORIGIN = 'https://taarabtadel.github.io';

export interface PageSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogType: 'website' | 'article';
  ogImage: string;
  keywords: string;
  jsonLd: Record<string, unknown>[];
}

export function toAbsoluteUrl(path: string): string {
  return `${SITE_ORIGIN}${withBase(path)}`;
}

function parseIsoDate(viDate: string): string {
  const parts = viDate.split('/');
  if (parts.length === 3) {
    return `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
  }
  return '2026-12-10';
}

export function getHomeSeo(): PageSeoMeta {
  const canonicalUrl = toAbsoluteUrl('/');
  const ogImage = toAbsoluteUrl('/images/banner-con-co.webp');

  return {
    title: 'Tour Đảo Cồn Cỏ 2 Ngày 1 Đêm – Phước An DMZ | Du lịch Quảng Trị',
    description:
      'Đặt tour khám phá Đảo Cồn Cỏ hoang sơ 2 ngày 1 đêm từ Cảng Cửa Việt bằng tàu cao tốc cùng Phước An DMZ. Giá trọn gói từ 1.650.000đ/khách, lịch trình chi tiết, hải sản tươi ngon.',
    canonicalPath: '/',
    ogType: 'website',
    ogImage,
    keywords:
      'tour đảo Cồn Cỏ, du lịch Cồn Cỏ 2 ngày 1 đêm, Phước An DMZ, du lịch Quảng Trị, tàu cao tốc Cửa Việt Cồn Cỏ, giá tour Cồn Cỏ',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'TravelAgency',
        name: SITE_INFO.companyName,
        alternateName: SITE_INFO.brandName,
        url: canonicalUrl,
        logo: toAbsoluteUrl('/images/logo-phuoc-an.webp'),
        image: ogImage,
        telephone: '+84911212246',
        email: SITE_INFO.email,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Đông Hà',
          addressRegion: 'Quảng Trị',
          addressCountry: 'VN',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'TouristTrip',
        name: 'Tour khám phá Đảo Cồn Cỏ hoang sơ 2 ngày 1 đêm',
        description: HOME_INTRO.paragraph,
        touristType: ['Du lịch biển đảo', 'Du lịch trải nghiệm', 'Du lịch gia đình', 'Du lịch đoàn thể'],
        image: [ogImage, toAbsoluteUrl(HOME_INTRO.image)],
        provider: {
          '@type': 'TravelAgency',
          name: SITE_INFO.companyName,
          telephone: '+84911212246',
        },
        itinerary: {
          '@type': 'ItemList',
          numberOfItems: 2,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Ngày 1: Cảng Cửa Việt – Đảo Cồn Cỏ – Cua Đá – Cột cờ – Bến Nghè – Mỏm Hổ – Ngọn Hải đăng',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Ngày 2: Ngắm bình minh Cồn Cỏ – Tự do dạo bộ – Tàu cao tốc về Cảng Cửa Việt',
            },
          ],
        },
        offers: PRICE_TIERS.map((tier) => ({
          '@type': 'Offer',
          name: `Tour Cồn Cỏ 2N1Đ (${tier.groupSize})`,
          price: tier.price.replace(/\./g, ''),
          priceCurrency: 'VND',
          availability: 'https://schema.org/InStock',
          url: canonicalUrl,
        })),
      },
    ],
  };
}

export function getArticlesListSeo(): PageSeoMeta {
  const canonicalUrl = toAbsoluteUrl('/bai-viet/');
  const ogImage = toAbsoluteUrl('/images/cot-co-con-co.webp');

  return {
    title: 'Bài viết & Cẩm nang Du lịch Đảo Cồn Cỏ | Phước An DMZ Quảng Trị',
    description:
      'Tổng hợp bài viết, cẩm nang du lịch Đảo Cồn Cỏ: các điểm tham quan đẹp, món ngon đặc sản biển đảo, hoạt động trải nghiệm và kinh nghiệm đi tour 2 ngày 1 đêm.',
    canonicalPath: '/bai-viet/',
    ogType: 'website',
    ogImage,
    keywords:
      'bài viết đảo Cồn Cỏ, cẩm nang du lịch Cồn Cỏ, điểm tham quan Cồn Cỏ, đặc sản Cồn Cỏ, kinh nghiệm du lịch Quảng Trị',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Bài viết & Cẩm nang khám phá Đảo Cồn Cỏ',
        url: canonicalUrl,
        description:
          'Tổng hợp cẩm nang du lịch, điểm tham quan, ẩm thực và hoạt động trải nghiệm tại Đảo Cồn Cỏ Quảng Trị.',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: ARTICLES.map((article, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            url: toAbsoluteUrl(`/bai-viet/${article.slug}/`),
            name: article.title,
          })),
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: toAbsoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Bài viết', item: canonicalUrl },
        ],
      },
    ],
  };
}

export function getArticleDetailSeo(slug: string): PageSeoMeta {
  const article: Article | undefined = getArticleBySlug(slug);
  if (!article) {
    return {
      title: 'Không tìm thấy bài viết | Phước An DMZ',
      description: 'Bài viết bạn đang tìm kiếm không tồn tại trên hệ thống Phước An DMZ.',
      canonicalPath: '/bai-viet/',
      ogType: 'website',
      ogImage: toAbsoluteUrl('/images/banner-con-co.webp'),
      keywords: 'Phước An DMZ, Đảo Cồn Cỏ',
      jsonLd: [],
    };
  }

  const canonicalPath = `/bai-viet/${article.slug}/`;
  const canonicalUrl = toAbsoluteUrl(canonicalPath);
  const ogImage = toAbsoluteUrl(article.image);
  const isoDate = parseIsoDate(article.publishedAt);

  return {
    title: `${article.title} | Phước An DMZ`,
    description: article.excerpt,
    canonicalPath,
    ogType: 'article',
    ogImage,
    keywords: `${article.category}, đảo Cồn Cỏ, du lịch Quảng Trị, Phước An DMZ`,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.excerpt,
        image: ogImage,
        datePublished: isoDate,
        dateModified: isoDate,
        inLanguage: 'vi-VN',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        author: {
          '@type': 'Organization',
          name: SITE_INFO.companyName,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_INFO.companyName,
          logo: {
            '@type': 'ImageObject',
            url: toAbsoluteUrl('/images/logo-phuoc-an.webp'),
          },
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: toAbsoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Bài viết', item: toAbsoluteUrl('/bai-viet/') },
          { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl },
        ],
      },
    ],
  };
}

function escapeAttr(val: string): string {
  return val.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function renderSeoHeadTags(meta: PageSeoMeta): string {
  const canonicalUrl = toAbsoluteUrl(meta.canonicalPath);
  const jsonLdScripts = meta.jsonLd
    .map(
      (schema) =>
        `    <script type="application/ld+json">${JSON.stringify(schema)}</script>`
    )
    .join('\n');

  return [
    `    <title>${escapeAttr(meta.title)}</title>`,
    `    <meta name="description" content="${escapeAttr(meta.description)}" />`,
    `    <meta name="keywords" content="${escapeAttr(meta.keywords)}" />`,
    `    <meta name="robots" content="index, follow" />`,
    `    <link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`,
    `    <meta property="og:locale" content="vi_VN" />`,
    `    <meta property="og:type" content="${meta.ogType}" />`,
    `    <meta property="og:site_name" content="${escapeAttr(SITE_INFO.companyName)}" />`,
    `    <meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `    <meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `    <meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`,
    `    <meta property="og:image" content="${escapeAttr(meta.ogImage)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    `    <meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
    `    <meta name="twitter:image" content="${escapeAttr(meta.ogImage)}" />`,
    jsonLdScripts,
  ]
    .filter(Boolean)
    .join('\n');
}
