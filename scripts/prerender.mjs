import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

async function prerender() {
  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');

  const vite = await createServer({
    root: rootDir,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
  });

  try {
    const { renderFullAppHtml, getSeoForRoute, parsePathname } = await vite.ssrLoadModule(
      '/src/renderApp.ts'
    );
    const { renderSeoHeadTags, toAbsoluteUrl } = await vite.ssrLoadModule('/src/seo/meta.ts');
    const { ARTICLES } = await vite.ssrLoadModule('/src/data/articles.ts');

    const routes = [
      { pathname: '/', priority: '1.0', changefreq: 'weekly', lastmod: '2026-12-16' },
      { pathname: '/bai-viet/', priority: '0.8', changefreq: 'weekly', lastmod: '2026-12-16' },
      ...ARTICLES.map((article) => ({
        pathname: `/bai-viet/${article.slug}/`,
        priority: '0.7',
        changefreq: 'monthly',
        lastmod: article.publishedAt.split('/').reverse().join('-'),
      })),
    ];

    for (const item of routes) {
      const parsed = parsePathname(item.pathname);
      const seoMeta = getSeoForRoute(parsed);
      const seoHeadHtml = renderSeoHeadTags(seoMeta);
      const appHtml = renderFullAppHtml(parsed);

      const html = template
        .replace(/<!--SEO_HEAD-->[\s\S]*?<!--\/SEO_HEAD-->/, seoHeadHtml)
        .replace('<!--APP_HTML-->', appHtml);

      const outPath =
        item.pathname === '/'
          ? path.join(distDir, 'index.html')
          : path.join(distDir, item.pathname.replace(/^\/|\/$/g, ''), 'index.html');

      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, html, 'utf-8');
      console.log(`Prerendered: ${item.pathname} -> ${path.relative(rootDir, outPath)}`);
    }

    // SPA fallback for GitHub Pages and disable Jekyll processing
    fs.copyFileSync(path.join(distDir, 'index.html'), path.join(distDir, '404.html'));
    fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf-8');

    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${toAbsoluteUrl(r.pathname)}</loc>
    <lastmod>${r.lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
    console.log('Generated: dist/sitemap.xml, dist/404.html, dist/.nojekyll');
  } finally {
    await vite.close();
  }
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
