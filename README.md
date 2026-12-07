# verimun.com

The Verimun website: one static page (`index.html`) plus Cloudflare Pages security headers (`_headers`).

Deploy: Cloudflare Pages, no build step. The output directory is the repository root.

The contact form posts to the `ENDPOINT` set near the bottom of `index.html`. It is empty until a form service is connected. While it's empty, the form tells visitors to email instead.
