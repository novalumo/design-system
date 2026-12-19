/**
 * The single-file build loaded without a bundler as <script type="module" src="…/novalumo-ui.js"> (core included)
 */
import { start } from './start.ts';

start();

export { commandHTML, enhance, tocHTML, treeHTML } from '@novalumo/ui-core';
