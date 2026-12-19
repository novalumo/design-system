/**
 * Astro の部品のブラウザ側の動き（部品の <script> から読み込む。Astro が 1 回だけ読み込むようまとめる）。
 * スイッチとタブは Astro の部品が付ける印だけを見る。島（React など）の同じ部品を二重に動かさないため
 */
import { enhance } from '@novalumo/ui-core';

enhance(document, { switch: '[data-nv-switch]', tabs: '[data-nv-tabs]' });
