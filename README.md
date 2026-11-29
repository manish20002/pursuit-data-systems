# pursuit

A modern multi-page website for Pursuit Data Systems built with Vue 3 and Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

## Contact Form Delivery

The Contact Us form is ready to use once a submission endpoint is configured. Until then,
the Send Enquiry button stays disabled and the form does not send or store submissions.

1. Copy `.env.example` to `.env.local`.
2. Set `VITE_CONTACT_ENDPOINT` to your deployed HTTPS endpoint.
3. Rebuild and deploy the site.

The endpoint should accept a JSON `POST` with `name`, `email`, `company`, `service`, and
`message` fields, and return a successful HTTP status when the submission is accepted.
For a cross-origin endpoint, configure CORS to allow the website's origin. Never put
private API keys or secrets in `VITE_` variables; they are included in browser code.

## GitHub Pages

Every push to `main` builds and deploys the site using GitHub Actions:
[https://manish20002.github.io/pursuit-data-systems/](https://manish20002.github.io/pursuit-data-systems/).

The production build uses the repository's Pages path, while local development continues
to use the root path.
