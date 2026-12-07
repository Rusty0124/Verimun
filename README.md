# verimun.com

The Verimun website: one static page (`index.html`) plus Cloudflare Pages security headers (`_headers`).

Deploy: Cloudflare Pages, no build step. The output directory is the repository root.

The contact form posts to Formspree (`ENDPOINT` near the bottom of `index.html`, and the form's `action` for visitors without JavaScript), which forwards to the Verimun inbox.
