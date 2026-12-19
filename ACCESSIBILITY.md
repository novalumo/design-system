# Accessibility

The Novalumo Design System treats WCAG 2.2 AA as the minimum.

- Colour pairs are verified by tests (`packages/tokens/test/contrast.test.ts`).
- Controls are at least 32px and work with a keyboard. Focus is shown with a 2px ring.
- State is shown not only with colour but with shape, marks and words.
- Components that need a name (switches, tabs, icon-only buttons and so on) take the name as a required argument.
- Motion stops under `prefers-reduced-motion`, and frosted glass turns opaque under `prefers-reduced-transparency`.

How to use each component and what to watch for are in the docs' [Accessibility](https://designsystem.novalumo.com/docs/accessibility/) page and each component's page.

## Reporting a problem

If a component can't be used with a keyboard, a screen reader, zoom or similar, let us know in an [issue](https://github.com/novalumo/design-system/issues). It helps to include the component, framework, browser, assistive technology and the behaviour you expected.
