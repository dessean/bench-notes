# Bench Notes

A six-page Windows 11 field guide. Extract the ZIP and open index.html in a browser. Each page is directly editable in a text editor.

## Where to add your pictures

The homepage includes original desktop artwork. The guide screenshots are in the img folder and are listed below.

| Page | Section and picture | Screenshot file |
| --- | --- | --- |
| diagnose.html | My new SSD is missing — show the disk label, capacity and volume in Disk Management | img/disk-management.png |
| diagnose.html | My speaker icon has an X — show the output selector and volume under Settings > System > Sound | img/sound-output.png |
| diagnose.html | My Wi-Fi disappeared — show Wi-Fi and Airplane mode under Network & internet | img/wifi-settings.png |
| startup.html | Choose one startup app — show Status and Startup impact in Task Manager | img/startup-apps.png |
| storage.html | Find what is filling your drive — show the category breakdown under Settings > System > Storage | img/storage-settings.png |
| performance.html | Catch the slowdown in Task Manager — show CPU, Memory and Disk on the Processes tab | img/task-manager.png |

## Implementation

The original layout uses semantic HTML, custom CSS, Bootstrap 5.3.3 Grid (MIT) for article columns, and vanilla JavaScript for the filter, mobile navigation and form. Google Fonts supplies DM Sans, Instrument Serif and IBM Plex Mono, with local fallbacks. Every symptom card works as a regular link.

The contact form validates a name, email, address, phone number and question, then sends the message through Formspree. Use sample details when demonstrating it.

## Accessibility

- Semantic elements such as `<header>`, `<nav>`, `<main>`, `<section>` and `<footer>` identify the page structure. The skip link takes keyboard users directly to the main content.
- The symptom filters use `role="group"` with an accessible label. The guide count and contact form feedback use `role="status"` to announce updates. The active navigation link uses `aria-current="page"`.
- The homepage illustration and the guide screenshots have descriptive `alt` text. Form controls have visible labels and associated error messages. Keyboard focus is visible, and the site respects reduced-motion preferences.

## SEO

- Netlify serves short, descriptive addresses such as `/diagnose`, `/storage` and `/contact`. Every page has a unique title, meta description and canonical URL on the Netlify domain.
- Pages organize content with a main heading, section headings and ordered steps where appropriate. Site-wide navigation and links from symptoms to guides help readers and crawlers find related pages.
- [robots.txt](https://bench-notes.netlify.app/robots.txt) permits crawling and points to the [XML sitemap](https://bench-notes.netlify.app/sitemap.xml), which lists all six canonical page URLs.

## Deployment and course evidence

Netlify deploys the main branch from GitHub. The repository root is the publish directory and there is no build command. The _headers file configures caching for CSS, JavaScript, images and HTML. CSS and JS filenames are versioned. The homepage image uses WebP, guide images load lazily and scripts are deferred.

| Homepage test | Local HTTP baseline | Netlify CDN |
| --- | ---: | ---: |
| Median Chrome Network Load, three runs | 200 ms | 475 ms |
| Median mobile Lighthouse LCP, three earlier runs | 2.6 s | 2.8 s |

The local server ran on the test computer. These results compare local and hosted loading. A public origin without a CDN would be needed to estimate the effect of the CDN on remote visitors.
