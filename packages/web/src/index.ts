export { enhance, type EnhanceOptions } from '@novalumo/ui-core';
/** Builds a tree's contents from an array of items (for innerHTML of `.nv-tree`) */
export { treeHTML, type TreeNode } from '@novalumo/ui-core';
/** Builds a command palette's contents from an array of items (for innerHTML of `dialog.nv-command`) */
export { commandHTML, type CommandItem, type CommandOptions } from '@novalumo/ui-core';
/** Builds a table of contents from an array of headings (for innerHTML of `nav.nv-toc`) */
export { tocHTML, type TocItem, type TocOptions } from '@novalumo/ui-core';
/** Builds a tag input's tag list and suggestions (for innerHTML of `.nv-taginput__list` and `.nv-taginput__suggestions`) */
export { tagListHTML, tagSuggestionsHTML, type TagInputLabels } from '@novalumo/ui-core';
/** Builds the contents of the small charts (for innerHTML of `.nv-heatmap`, `.nv-bars` and `.nv-gauge`) */
export {
  barChartHTML,
  gaugeAttrs,
  gaugeHTML,
  gaugePercent,
  heatmapHTML,
  heatmapLevel,
  type BarItem,
  type GaugeOptions,
  type HeatmapItem,
  type HeatmapLevel,
} from '@novalumo/ui-core';
/** Sets a tag input's own splitting and clean-up rules */
export { setTagNormalizer, type TagNormalizer } from '@novalumo/ui-core';
