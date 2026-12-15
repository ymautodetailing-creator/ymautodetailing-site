// Builds the static site into ./dist. No dependencies needed: `node build.mjs`
import { mkdir, rm, writeFile, cp } from 'node:fs/promises';
import { site } from './src/config.mjs';
import { layout, hero, quoteBtn, callBtn } from './src/layout.mjs';
import home from './src/pages/home.mjs';
import ceramic from './src/pages/ceramic.mjs';
import paint from './src/pages/paint-correction.mjs';
import fullDetail from './src/pages/full-detail.mjs';
import contact from './src/pages/contact.mjs';
import reviews from './src/pages/reviews.mjs';
import { blogIndex, postPages, posts } from './src/pages/blog.mjs';

const notFound = {
  path: '/404',
  out: '404.html',
  title: 'Page Not Found | YM Auto Detailing',
  description: 'This page could not be found.',
  body: `${hero({
    title: 'Page Not Found',
    eyebrow: "Looks like this page took a wrong turn",
    img: 'nsx-hood-after-polish-and-ceramic-coating',
    small: true,
    buttons: [`<a class="btn btn-primary" href="/">Back to Home</a>`, quoteBtn('Get a Quote', 'btn btn-outline'), callBtn()],
  })}`,
};

const pages = [home, ceramic, paint, fullDetail, reviews, blogIndex, ...postPages, contact, notFound];

const OUT = 'dist';
await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });
await cp('public', OUT, { recursive: true });

for (const page of pages) {
  await writeFile(`${OUT}/${page.out}`, layout(page));
}

// robots.txt + sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const urls = pages.filter((p) => p !== notFound).map((p) => site.url + (p.path === '/' ? '/' : p.path));
await writeFile(
  `${OUT}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`,
);
await writeFile(
  `${OUT}/robots.txt`,
  site.indexable
    ? `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`
    : `# Preview copy: not indexed until site.indexable = true in src/config.mjs\nUser-agent: *\nDisallow: /\n`,
);

// Redirects: old Duda URLs → new ones (301 keeps Google rankings)
const redirects = [
  '/paint-correction /paint-correction-orlando 301',
  '/home / 301',
  ...posts.filter((p) => p.oldSlug).map((p) => `/${p.oldSlug} /${p.slug} 301`),
];
await writeFile(`${OUT}/_redirects`, redirects.join('\n') + '\n');

console.log(`Built ${pages.length} pages → ${OUT}/  (indexable: ${site.indexable})`);
