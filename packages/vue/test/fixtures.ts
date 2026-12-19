import { h, type VNode } from 'vue';
import type { CaseName } from '../../../test/parity/cases.ts';
import {
  Accordion, Alert, Avatar, Breadcrumb, Button, Card, CardText, CardTitle, Checkbox, Choice, Input, ListItem,
  Navbar, NavbarLink, NavbarLinks, Notice, Pagination, Ring, Select, Stat, Steps, Switch, Tabs, Tag, Toast,
} from '../src/index.ts';

/** test/parity/cases.ts と同じ組み立て */
export const fixtures: Record<CaseName, () => VNode> = {
  button: () => h(Button, null, () => '送る'),
  buttonLink: () => h(Button, { href: '/next', variant: 'tint', arrow: true }, () => '次へ'),
  tag: () => h(Tag, { tone: 'mint' }, () => '公開中'),
  tagLink: () => h(Tag, { href: '/tags/astro' }, () => 'Astro'),
  card: () => h(Card, { tone: 'sky', arrow: true }, () => [h(CardTitle, { href: '/a' }, () => '見出し'), h(CardText, null, () => '本文')]),
  alert: () => h(Alert, { variant: 'success', title: '保存しました' }, () => '内容'),
  input: () => h(Input, { id: 'email', label: 'メール', hint: '仕事用', error: '形式が違います', required: true }),
  select: () => h(Select, { id: 'region', label: '地域', options: [{ value: 'jp', label: '日本' }] }),
  checkbox: () => h(Checkbox, { label: '同意する', name: 'agree' }),
  choice: () => h(Choice, { title: '月額', description: '毎月払う', name: 'plan', value: 'monthly' }),
  switch: () => h(Switch, { 'aria-label': '通知', modelValue: true }),
  tabs: () => h(Tabs, { label: '期間', items: [{ value: 'm', label: '月' }, { value: 'y', label: '年' }], modelValue: 'y' }),
  navbar: () => h(Navbar, null, () => h(NavbarLinks, null, () => h(NavbarLink, { href: '/', current: true }, () => 'ホーム'))),
  breadcrumb: () => h(Breadcrumb, { items: [{ label: 'ホーム', href: '/' }, { label: 'お知らせ' }] }),
  pagination: () => h(Pagination, { current: 6, total: 12, href: (p: number) => `/p/${p}` }),
  paginationPrevNext: () => h(Pagination, { current: 1, total: 2, href: (p: number) => `/p/${p}`, prevNext: true }),
  steps: () => h(Steps, { current: 2, items: [{ title: '入力', description: '内容を書く' }, { title: '確認' }, { title: '完了' }] }),
  listItem: () => h(ListItem, { href: '/n/1', title: 'お知らせ' }, { meta: () => '2026.12.18' }),
  notice: () => h(Notice, { href: '/info', tone: 'warning' }, () => '年末年始の休業'),
  avatar: () => h(Avatar, { tone: 'peach', size: 40, name: 'ノバ' }, () => 'ノ'),
  ring: () => h(Ring, { value: 72 }),
  stat: () => h(Stat, { value: 98, unit: '%', label: '満足度' }),
  accordion: () => h(Accordion, { summary: '質問' }, () => '答え'),
  toast: () => h(Toast, null, () => 'コピーしました'),
};
