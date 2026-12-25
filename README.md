# docs.systems42.org

[![docs.systems42.org: user guide and reference for systems42 (in progress)](docs/assets/img/og-image.png)](https://docs.systems42.org)

User guide and reference documentation of [systems42](https://systems42.org). For now the site links to the guides in the [systems42 repository](https://github.com/systems42-org/systems42/tree/main/sys42/method); they move here step by step.

**[Outline and drafts](drafts/README.md):** the proposed structure of the documentation, with links to the pages written so far. Drafts live in `drafts/` and are not published.

The site lives in `docs/`. GitHub Pages builds that folder on every push to `main` with its built-in Jekyll 3 (Settings > Pages: branch `main`, folder `/docs`).

The layout is taken from [systems42.org-site](https://github.com/systems42-org/systems42.org-site). `docs/assets/css/` holds that site's `_sass/` partials as plain CSS, because the built-in Jekyll cannot compile them. When the look or the navigation changes there, change it here too.

Build it locally as GitHub does (needs Docker), into `_site/`:

```
docker run --rm --platform linux/amd64 -v "$PWD":/w -w /w/docs --entrypoint github-pages ghcr.io/actions/jekyll-build-pages:v1.0.13 build -s /w/docs -d /w/_site
python3 -m http.server 4243 -d _site   # http://localhost:4243
```

The link preview (`og:` and `twitter:` tags) is written by hand in `docs/_includes/head.html`, because the built-in Jekyll takes no extra plugins. Its default image is `docs/assets/img/og-image.png` (1280×640), also used as the repo's social preview. A page can set its own `image` and `image_alt` in its front matter.
