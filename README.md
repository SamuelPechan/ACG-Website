# ACG website

This repository contains the ACG marketing site: a responsive, dependency-free static website built with HTML, CSS, and JavaScript.

The site includes basic technical SEO foundations: a descriptive title and meta description, canonical and social metadata, structured `WebSite` data, `robots.txt`, and a sitemap.

## Run locally

Open `index.html` in a browser, or run a local server from this folder:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Before launch

- Replace `hello@acg.example` in `index.html` and `script.js` with ACG’s real business inbox.
- Confirm the final service descriptions and the public `$500` starting-point language.
- Enable GitHub Pages for the repository if you want a live `github.io` URL.
- Review the contact flow on a device with an email app installed. This version does not store or transmit form submissions itself; it opens the visitor’s email client.
