/**
 * フレームワークごとの出力の差（属性と class の順・空白・コメント・style の書き方・フレームワークの印。Solid の _hk は hydration の目印。Angular の ng- と部品を選ぶ nvXxx 属性）を消して比べられる形にする
 */
import { JSDOM } from 'jsdom';

const { window } = new JSDOM('');
const IGNORED_ATTR = /^(data-v-|data-astro-|data-nv-|data-svelte-|data-value$|_hk$|ng-|_ng|nv[a-z])/;

const styleText = (s: string): string =>
  s
    .split(';')
    .map((d) => d.trim())
    .filter(Boolean)
    .map((d) => {
      const i = d.indexOf(':');
      return `${d.slice(0, i).trim()}:${d.slice(i + 1).trim()}`;
    })
    .join(';');

// class の並びは意味を持たない（Angular は束ねた class を並べ替えて出す）
const classText = (s: string): string => s.split(/\s+/).filter(Boolean).sort().join(' ');

const escapeText = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escapeAttr = (s: string): string => escapeText(s).replace(/"/g, '&quot;');

// 部品が自分で振る題の id（nv-…-title）はフレームワークごとに違う
const ownId = (s: string): string => s.replace(/^nv\S*-title$/, 'nv-title');

const VOID = new Set(['br', 'img', 'input', 'hr', 'meta', 'link']);

const serialize = (node: Node): string => {
  if (node.nodeType === window.Node.TEXT_NODE) return escapeText(node.textContent ?? '');
  if (node.nodeType !== window.Node.ELEMENT_NODE) return '';
  const el = node as Element;
  const tag = el.tagName.toLowerCase();
  if (tag === 'script' || tag === 'style') return '';
  const attrs = [...el.attributes]
    .filter((a) => !IGNORED_ATTR.test(a.name) && !(a.name === 'style' && !a.value))
    .map((a) => [a.name, a.name === 'style' ? styleText(a.value) : a.name === 'class' ? classText(a.value) : ownId(a.value)] as const)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([n, v]) => ` ${n}="${escapeAttr(v)}"`)
    .join('');
  const children = (tag === 'template' ? [...(el as HTMLTemplateElement).content.childNodes] : [...el.childNodes]).map(serialize).join('');
  return VOID.has(tag) ? `<${tag}${attrs}>` : `<${tag}${attrs}>${children}</${tag}>`;
};

/** 空白だけのテキストを落とし、隣り合うテキストをまとめる */
const clean = (root: Node): void => {
  // 回しながら消すので、生きた NodeList を配列に写してから回す
  // oxlint-disable-next-line unicorn/no-useless-spread
  for (const child of [...root.childNodes]) {
    if (child.nodeType === window.Node.COMMENT_NODE) child.remove();
    else if (child.nodeType === window.Node.TEXT_NODE && !(child.textContent ?? '').trim()) child.remove();
    else if (child.nodeType === window.Node.ELEMENT_NODE) clean(child);
  }
  root.normalize();
};

export const normalize = (html: string): string => {
  const t = window.document.createElement('template');
  t.innerHTML = html;
  clean(t.content);
  return [...t.content.childNodes].map(serialize).join('');
};
