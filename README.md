# Bench Notes

A six-page Windows 11 field guide. Extract the ZIP and open index.html in a browser. Each page is directly editable in a text editor.

## Where to add your pictures

The homepage already includes original desktop artwork. Each of the six steps below includes an illustrated example you can replace with your own Windows screenshot. Save it as a PNG in the img folder using the exact existing filename. Keep the replacement readable on a phone by cropping to the relevant controls. Hide usernames, email addresses, network names and personal filenames. If the contents change, update the image's alt text and caption in the indicated HTML page.

| Page | Section and picture | Replace this file |
| --- | --- | --- |
| diagnose.html | My new SSD is missing — show the disk label, capacity and volume in Disk Management | img/disk-management.png |
| diagnose.html | My speaker icon has an X — show the output selector and volume under Settings > System > Sound | img/sound-output.png |
| diagnose.html | My Wi-Fi disappeared — show Wi-Fi and Airplane mode under Network & internet | img/wifi-settings.png |
| startup.html | Choose one startup app — show Status and Startup impact in Task Manager | img/startup-apps.png |
| storage.html | Find what is filling your drive — show the category breakdown under Settings > System > Storage | img/storage-settings.png |
| performance.html | Catch the slowdown in Task Manager — show CPU, Memory and Disk on the Processes tab | img/task-manager.png |

## Implementation

The original layout uses semantic HTML, custom CSS, Bootstrap 5.3.3 Grid (MIT) for article columns, and vanilla JavaScript for the filter, mobile navigation and form. Google Fonts supplies DM Sans, Instrument Serif and IBM Plex Mono, with local fallbacks. Every symptom card works as a regular link. Accessibility features include keyboard focus styling, labeled controls, a skip link, form field errors, descriptive images and reduced-motion support. Every page has a unique title, description and canonical URL. The sitemap and robots.txt use the configured Sites origin.

The contact form validates the required name, email, phone number and question, then sends the message through Formspree. The country field is optional. Use sample details when demonstrating it.

## Deployment and course evidence

The dist contents (the root of this ZIP) can be served by a static host. The _headers file supplies cache rules for hosts that support Netlify-style header configuration. CSS and JS filenames are versioned; bump the version and update references when those files change. The home illustration is WebP, guide images are lazy-loaded and scripts are deferred. If you use a different deployment domain, replace the Sites origin in the HTML, sitemap.xml and robots.txt.

For a CDN comparison, serve the same files from your chosen origin and CDN endpoint. Test the same page three times per endpoint using identical device, network and cache settings. Record the median load time and LCP for each. Confirm cache-control response headers on the hosted assets and capture the two test reports and deployed site. No paired origin/CDN measurements are included in this build.
