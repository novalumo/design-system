# @novalumo/ui-astro

Astro components for the Novalumo design system. Components have no look of their own; they only add the `nv-` classes of `@novalumo/ui-css` and ARIA attributes, so every framework gets the same HTML and the same look.

```sh
npm install @novalumo/ui-astro @novalumo/ui-css tailwindcss
```

Load the CSS once for the whole site (on top of Tailwind CSS v4).

```css
@import 'tailwindcss';
@import '@novalumo/ui-css';
```

```astro
---
import { Button, Card, CardTitle, CardText } from '@novalumo/ui-astro';
---
<Card tone="mint" arrow>
  <CardTitle href="/services">Services</CardTitle>
  <CardText>Web and app development</CardText>
</Card>
<Button href="/contact" arrow>Contact us</Button>
```

The only JavaScript is small `<script>`s for switches, tabs and dialogs. Default labels follow `Astro.currentLocale` (English or Japanese).

Docs: https://designsystem.novalumo.com · Component samples (Storybook): https://designsystem.storybook.novalumo.dev

License: MIT
