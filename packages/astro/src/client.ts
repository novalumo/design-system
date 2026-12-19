/**
 * Browser behaviour for the Astro components (loaded from the components' <script>, bundled so Astro loads it once).
 * Switches and tabs only look at the markers the Astro components add, so the same components in islands (React and so on) aren't driven twice
 */
import { enhance } from '@novalumo/ui-core';

enhance(document, { switch: '[data-nv-switch]', tabs: '[data-nv-tabs]' });
