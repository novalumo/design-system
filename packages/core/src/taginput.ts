/**
 * Tag input (add free-form tags and pick from suggestions). core builds the tag list and the suggestions, and every framework puts the same markup
 * around its own input. bindTagInput adds and removes tags in the DOM directly and fires nv-change (detail.value is the new string[]).
 * When the value changes from outside, setTagInputValue redraws the two lists
 */
import { iconPaths, type IconName } from './icons.ts';

export type TagInputLabels = {
  /** Name of a tag's remove button. {tag} is replaced with the tag */
  remove: string;
  /** Name of a suggestion's add button. {tag} is replaced with the tag */
  add: string;
};

const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

const svg = (name: IconName) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${iconPaths[name]}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;

const fill = (template: string, tag: string) => template.replaceAll('{tag}', tag);

/** Value as stored in data-nv-value and data-nv-suggestions: tags never contain a comma, because a comma adds the tag */
export const joinTags = (tags: readonly string[]): string => tags.join(',');
export const splitTags = (s: string | null | undefined): string[] => (s ? s.split(',').filter(Boolean) : []);

/** Trim, drop commas and empty or repeated tags */
export const normalizeTags = (tags: readonly string[]): string[] => {
  const out: string[] = [];
  for (const t of tags) {
    const v = t.replaceAll(',', ' ').trim();
    if (v && !out.includes(v)) out.push(v);
  }
  return out;
};

/** Turns the tags so far plus what was just typed into the new list (split on spaces, lower-case, and so on) */
export type TagNormalizer = (tags: readonly string[]) => readonly string[];

// A function can't go in a data attribute, so components register it here
const normalizers = new WeakMap<Element, TagNormalizer>();
export const setTagNormalizer = (root: Element, normalize: TagNormalizer | undefined): void => {
  if (normalize) normalizers.set(root, normalize);
  else normalizers.delete(root);
};

const maxOf = (root: Element): number => Number(root.getAttribute('data-nv-max') || Infinity);

/** The list after the root's own normalizer and its limit (data-nv-max) */
export const nextTags = (root: Element, tags: readonly string[]): string[] =>
  normalizeTags(normalizers.get(root)?.(tags) ?? tags).slice(0, maxOf(root));

/** The chosen tags, each with a remove button (and a hidden input when name is given, so a form sends one value per tag) */
export const tagListHTML = (tags: readonly string[], labels: TagInputLabels, name?: string | null): string =>
  tags
    .map(
      (t) =>
        `<li class="nv-taginput__tag">${esc(t)}<button type="button" class="nv-taginput__remove" data-value="${esc(t)}" aria-label="${esc(fill(labels.remove, t))}">${svg('close')}</button>${
          name ? `<input type="hidden" name="${esc(name)}" value="${esc(t)}">` : ''
        }</li>`,
    )
    .join('');

/** Suggestions not chosen yet. None once the limit is reached */
export const tagSuggestionsHTML = (
  tags: readonly string[],
  suggestions: readonly string[],
  labels: TagInputLabels,
  max: number = Infinity,
): string =>
  (tags.length >= max ? [] : suggestions)
    .filter((s) => !tags.includes(s))
    .map(
      (s) =>
        `<button type="button" class="nv-chip nv-taginput__add" data-value="${esc(s)}" aria-label="${esc(fill(labels.add, s))}">${svg('plus')}${esc(s)}</button>`,
    )
    .join('');

const labelsOf = (root: Element): TagInputLabels => ({
  remove: root.getAttribute('data-nv-remove') ?? 'Remove {tag}',
  add: root.getAttribute('data-nv-add') ?? 'Add {tag}',
});

/** Redraw the tag list and suggestions for a value set from outside */
export const setTagInputValue = (root: HTMLElement, value: readonly string[]): void => {
  const tags = normalizeTags(value);
  const labels = labelsOf(root);
  root.setAttribute('data-nv-value', joinTags(tags));
  const list = root.querySelector('.nv-taginput__list');
  const sug = root.querySelector('.nv-taginput__suggestions');
  if (list) list.innerHTML = tagListHTML(tags, labels, root.getAttribute('data-nv-name'));
  if (sug) sug.innerHTML = tagSuggestionsHTML(tags, splitTags(root.getAttribute('data-nv-suggestions')), labels, maxOf(root));
};
