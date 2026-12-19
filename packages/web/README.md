# @novalumo/ui-web

A script that brings the Novalumo design system's nv- HTML to life just by loading it. It is for pages without a framework and uses no custom tags.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@novalumo/ui-css/dist/standalone.css" />
<script type="module" src="https://cdn.jsdelivr.net/npm/@novalumo/ui-web/dist/novalumo-ui.js"></script>

<button type="button" role="switch" aria-checked="false" class="nv-switch" aria-label="Notifications"></button>
```

With a bundler, use `import '@novalumo/ui-web/auto'`, or `import { enhance } from '@novalumo/ui-web'` to choose the scope. See the [docs](https://designsystem.novalumo.com/docs/frameworks/web/).
