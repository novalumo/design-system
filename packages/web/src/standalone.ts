/**
 * バンドラーなしで <script type="module" src="…/novalumo-ui.js"> と読み込む 1 ファイル版（core を中に含む）
 */
import { start } from './start.ts';

start();

export { commandHTML, enhance, tocHTML, treeHTML } from '@novalumo/ui-core';
