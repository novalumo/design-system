/**
 * Samples that check every framework outputs the same HTML.
 * Each package's test fixtures build the same component for each name here and compare the output with this HTML
 */
import { socialPaths } from '../../packages/core/src/social.ts';
import { calendarHTML } from '../../packages/core/src/calendar.ts';
import { treeHTML, type TreeNode } from '../../packages/core/src/tree.ts';
import { commandHTML, type CommandItem } from '../../packages/core/src/command.ts';
import { tocHTML, type TocItem } from '../../packages/core/src/toc.ts';
import { iconPaths } from '../../packages/core/src/icons.ts';
import { barChartHTML, heatmapHTML, type BarItem, type HeatmapItem } from '../../packages/core/src/chart.ts';
import { tagListHTML, tagSuggestionsHTML } from '../../packages/core/src/taginput.ts';

/** Items for the TOC sample (also used by every framework's fixture) */
export const tocItems: TocItem[] = [
  { id: 'intro', label: 'はじめに', depth: 2 },
  { id: 'setup', label: '入れ方', depth: 2 },
  { id: 'setup-astro', label: 'Astro の場合', depth: 3 },
];

/** Items for the command palette sample (also used by every framework's fixture) */
export const commandItems: CommandItem[] = [
  { value: 'new', label: '記事を書く', hint: 'N' },
  { value: 'home', label: 'ホーム', group: '移動', keywords: ['top'] },
  { value: 'settings', label: '設定', group: '移動' },
  { value: 'delete', label: '削除する', group: '操作', disabled: true },
];

/** Items for the chart samples (also used by every framework's fixture) */
export const heatmapItems: HeatmapItem[] = [
  { label: '12/1: 0 回', level: 0 },
  { label: '12/2: 3 回', level: 4 },
];
export const barItems: BarItem[] = [
  { label: '月', value: 4000, text: '4,000' },
  { label: '火', value: 8000, text: '8,000' },
];

/** Items for the tree sample (also used by every framework's fixture) */
export const treeItems: TreeNode[] = [
  {
    label: 'src',
    children: [
      { label: 'index.ts', value: 'src/index.ts' },
      { label: 'tree.ts', value: 'src/tree.ts' },
    ],
  },
  { label: 'docs', children: [{ label: 'README.md', value: 'docs/README.md' }] },
  { label: 'LICENSE', value: 'LICENSE', disabled: true },
];

const svg = (d: string) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${d}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;
const ARROW = svg('M5 12h14M13 6l6 6-6 6');
const CHECK = svg('m5 12.5 4.5 4.5L19 7.5');
const BANG = svg('M12 5v9M12 18.5v.01');
const CHEVRON = svg('m6 9.5 6 6 6-6');
const PLUS = svg('M12 5v14M5 12h14');
const HOME = svg('M4.5 11 12 4.5l7.5 6.5v8.5h-5v-5h-5v5h-5z');
const SEARCH = svg('M10.5 17.5a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4.5-4.5');
const MINUS = svg('M5 12h14');
const EYE_D = 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12ZM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z';
const EYE = svg(EYE_D);
const EYE_OFF = svg(`${EYE_D}M4 4l16 16`);
const HEART = svg(iconPaths.heart);
const BOOKMARK = svg(iconPaths.bookmark);
const LOGOUT = svg(iconPaths.logout);
const FILE = svg(iconPaths.file);
const TAG_LABELS = { remove: 'Remove {tag}', add: 'Add {tag}' };
const LINK_X = `<div class="nv-linkgroup"><p class="nv-linkgroup__title">アプリ</p><ul class="nv-linkgroup__list"><li><a class="nv-linkgroup__link" href="/x"><span>X</span><span class="nv-linkgroup__desc">説明</span></a></li></div></div>`;

export const cases = {
  /** <Button>送る</Button> */
  button: `<button type="button" class="nv-button">送る</button>`,
  /** <Button href="/next" variant="tint" arrow>次へ</Button> */
  buttonLink: `<a class="nv-button nv-button--tint" href="/next">次へ<span class="nv-arrow">${ARROW}</span></a>`,
  /** <Tag tone="mint">公開中</Tag> */
  tag: `<span class="nv-tag"><span class="nv-dot nv-dot--mint" aria-hidden="true"></span>公開中</span>`,
  /** <Tag href="/tags/astro">Astro</Tag> */
  tagLink: `<a class="nv-tag" href="/tags/astro"><span class="nv-dot" aria-hidden="true"></span>Astro</a>`,
  /** <Tag tone="success" icon="check">完了</Tag> */
  tagIcon: `<span class="nv-tag"><span class="nv-tag__icon nv-tag__icon--success" aria-hidden="true">${CHECK}</span>完了</span>`,
  /** <Tag href="/tags/hot" iconNode={'🔥'}>人気</Tag> */
  tagIconNode: `<a class="nv-tag" href="/tags/hot"><span class="nv-tag__icon" aria-hidden="true">🔥</span>人気</a>`,
  /** <Card tone="sky" arrow><CardTitle href="/a">見出し</CardTitle><CardText>本文</CardText></Card> */
  card: `<article class="nv-card nv-card--sky"><h3 class="nv-card__title"><a class="nv-card__link" href="/a">見出し</a></h3><p class="nv-card__text">本文</p><span class="nv-arrow nv-arrow--ink">${ARROW}</span></article>`,
  /** <Card tone="plain"><CardMedia>画像</CardMedia><CardTitle href="/a">見出し</CardTitle></Card> */
  cardPlain: `<article class="nv-card nv-card--plain"><div class="nv-card__media">画像</div><h3 class="nv-card__title"><a class="nv-card__link" href="/a">見出し</a></h3></article>`,
  /** <Alert variant="success" title="保存しました">内容</Alert> */
  alert: `<div class="nv-alert nv-alert--success" role="status">${CHECK}<p class="nv-alert__title">保存しました</p><span>内容</span></div>`,
  /** <Input id="email" label="メール" hint="仕事用" error="形式が違います" required /> */
  input: `<div class="nv-field"><label class="nv-field__label" for="email">メール<span class="nv-field__required">Required</span></label><input id="email" class="nv-input" required="" aria-invalid="true" aria-describedby="email-error email-hint"><span class="nv-field__error" id="email-error">${BANG}形式が違います</span><span class="nv-field__hint" id="email-hint">仕事用</span></div>`,
  /** <Select id="region" label="地域" options={[{ value: 'jp', label: '日本' }]} /> */
  select: `<div class="nv-field"><label class="nv-field__label" for="region">地域</label><select id="region" class="nv-input"><option value="jp">日本</option></select></div>`,
  /** <Checkbox label="同意する" name="agree" /> */
  checkbox: `<label class="nv-check"><input type="checkbox" name="agree"><span>同意する</span></label>`,
  /** <Choice title="月額" description="毎月払う" name="plan" value="monthly" /> */
  choice: `<label class="nv-choice"><input class="nv-visually-hidden" type="radio" name="plan" value="monthly"><strong>月額</strong><span>毎月払う</span></label>`,
  /** <Switch aria-label="通知" checked /> */
  switch: `<button type="button" role="switch" aria-checked="true" class="nv-switch" aria-label="通知"></button>`,
  /** <Tabs label="期間" items={[{ value: 'm', label: '月' }, { value: 'y', label: '年' }]} value="y" /> */
  tabs: `<div role="tablist" aria-label="期間" class="nv-tabs"><button type="button" role="tab" class="nv-tab" aria-selected="false" tabindex="-1">月</button><button type="button" role="tab" class="nv-tab" aria-selected="true" tabindex="0">年</button></div>`,
  /** <Navbar><NavbarLinks><NavbarLink href="/" current>ホーム</NavbarLink></NavbarLinks></Navbar> */
  navbar: `<nav aria-label="Main" class="nv-navbar nv-glass"><ul class="nv-navbar__links"><li><a class="nv-navbar__link" aria-current="page" href="/">ホーム</a></li></ul></nav>`,
  /** <Navbar variant="bar" center label="サイト"><NavbarBrand href="/">Novalumo</NavbarBrand><NavbarLinks><NavbarLink href="/a">A</NavbarLink></NavbarLinks><NavbarActions><Button>B</Button></NavbarActions></Navbar> */
  navbarBar: `<nav aria-label="サイト" class="nv-navbar nv-navbar--bar nv-navbar--center nv-glass"><a class="nv-navbar__brand" href="/">Novalumo</a><ul class="nv-navbar__links"><li><a class="nv-navbar__link" href="/a">A</a></li></ul><div class="nv-navbar__actions"><button type="button" class="nv-button">B</button></div></nav>`,
  /** <Navbar variant="corporate"><NavbarLinks><NavbarLink href="/" current>ホーム</NavbarLink></NavbarLinks></Navbar> */
  navbarCorporate: `<nav aria-label="Main" class="nv-navbar nv-navbar--corporate nv-glass"><ul class="nv-navbar__links"><li><a class="nv-navbar__link" aria-current="page" href="/">ホーム</a></li></ul></nav>`,
  /** <Footer variant="corporate"><FooterBrand>ロゴ</FooterBrand></Footer> */
  footerCorporate: `<footer class="nv-footer nv-footer--corporate"><div class="nv-footer__brand">ロゴ</div></footer>`,
  /** <NavbarDropdown label="製品" mega><LinkGroup title="アプリ"><LinkGroupItem href="/x" description="説明">X</LinkGroupItem></LinkGroup></NavbarDropdown> */
  navbarDropdown: `<li class="nv-navbar__item"><details class="nv-dropdown nv-dropdown--mega"><summary class="nv-navbar__link">製品${CHEVRON}</summary><div class="nv-dropdown__panel nv-glass">${LINK_X}</div></details></li>`,
  /** <SocialLinks><SocialLink network="github" href="https://github.com/novalumo" /></SocialLinks> */
  social: `<ul aria-label="Social" class="nv-social"><li><a class="nv-social__link" aria-label="GitHub" href="https://github.com/novalumo"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${socialPaths.github}" fill="currentColor"></path></svg></a></li></div>`,
  /** <Footer tone="ink"><FooterBrand>ロゴ</FooterBrand><FooterNav><LinkGroup title="会社"><LinkGroupItem href="/about">概要</LinkGroupItem></LinkGroup></FooterNav> 下の段: <p>© Novalumo</p></Footer> */
  footer: `<footer class="nv-footer nv-footer--ink" data-theme="dark"><div class="nv-footer__brand">ロゴ</div><nav aria-label="Footer" class="nv-footer__nav"><div class="nv-linkgroup"><p class="nv-linkgroup__title">会社</p><ul class="nv-linkgroup__list"><li><a class="nv-linkgroup__link" href="/about"><span>概要</span></a></li></div></div></nav><div class="nv-footer__bottom"><p>© Novalumo</p></div></footer>`,
  /** <Breadcrumb items={[{ label: 'ホーム', href: '/' }, { label: 'お知らせ' }]} /> */
  breadcrumb: `<nav aria-label="Breadcrumb"><ol class="nv-breadcrumb"><li><a class="nv-link" href="/">ホーム</a></li><li aria-current="page">お知らせ</li></ol></nav>`,
  /** <Pagination current={6} total={12} href={(p) => `/p/${p}`} /> */
  pagination: `<nav aria-label="Pagination"><ol class="nv-pagination">${[1, '…', 5, 6, 7, '…', 12]
    .map((p) =>
      p === '…'
        ? `<li><span aria-hidden="true">…</span></li>`
        : `<li><a href="/p/${p}"${p === 6 ? ' aria-current="page"' : ''} aria-label="Page ${p}">${p}</a></li>`,
    )
    .join('')}</ol></nav>`,
  /** <Pagination current={1} total={2} href={(p) => `/p/${p}`} prevNext /> */
  paginationPrevNext: `<nav aria-label="Pagination"><ol class="nv-pagination"><li aria-hidden="true"><span class="nv-pagination__prev">${ARROW}</span></li><li><a href="/p/1" aria-current="page" aria-label="Page 1">1</a></li><li><a href="/p/2" aria-label="Page 2">2</a></li><li><a class="nv-pagination__next" href="/p/2" rel="next" aria-label="Next page">${ARROW}</a></li></ol></nav>`,
  /** <LocaleProvider locale="ja"><Pagination current={1} total={2} href={(p) => `/p/${p}`} prevNext /></LocaleProvider> */
  paginationJa: `<nav aria-label="ページ送り"><ol class="nv-pagination"><li aria-hidden="true"><span class="nv-pagination__prev">${ARROW}</span></li><li><a href="/p/1" aria-current="page" aria-label="1 ページ">1</a></li><li><a href="/p/2" aria-label="2 ページ">2</a></li><li><a class="nv-pagination__next" href="/p/2" rel="next" aria-label="次のページ">${ARROW}</a></li></ol></nav>`,
  /** <Steps current={2} items={[{ title: '入力', description: '内容を書く' }, { title: '確認' }, { title: '完了' }]} /> */
  steps: `<ol class="nv-steps"><li data-done=""><span><strong>入力</strong><br>内容を書く</span></li><li aria-current="step"><span><strong>確認</strong></span></li><li><span><strong>完了</strong></span></li></ol>`,
  /** <ListItem href="/n/1" title="お知らせ" meta="2026.12.18" /> */
  listItem: `<li><a class="nv-list__row" href="/n/1"><span class="nv-meta">2026.12.18</span><span class="nv-list__title">お知らせ</span><span class="nv-arrow">${ARROW}</span></a></li>`,
  /** <Notice href="/info" tone="warning">年末年始の休業</Notice> */
  notice: `<a class="nv-notice" href="/info"><span class="nv-dot nv-dot--warning" aria-hidden="true"></span><span>年末年始の休業</span><span class="nv-notice__more">Details</span></a>`,
  /** <Avatar tone="peach" size={40} name="ノバ">ノ</Avatar> */
  avatar: `<span class="nv-avatar nv-avatar--peach" style="--_size: 40px" role="img" aria-label="ノバ">ノ</span>`,
  /** <Ring value={72} /> */
  ring: `<span class="nv-ring" style="--value: 72" role="img" aria-label="72 percent">72%</span>`,
  /** <Stat value={98} unit="%" label="満足度" /> */
  stat: `<div class="nv-stat"><span class="nv-stat__value">98<small>%</small></span><span class="nv-stat__label">満足度</span></div>`,
  /** <Accordion summary="質問">答え</Accordion> */
  accordion: `<details class="nv-accordion"><summary>質問</summary><div>答え</div></details>`,
  /** <Toast>コピーしました</Toast> */
  toast: `<div role="status" class="nv-toast nv-glass">${CHECK}コピーしました</div>`,
  /** <ChipGroup label="絞り込み"><Chip selected>Astro</Chip><Chip>Vue</Chip></ChipGroup> */
  chips: `<div role="group" aria-label="絞り込み" class="nv-chips"><button type="button" class="nv-chip" aria-pressed="true">Astro</button><button type="button" class="nv-chip">Vue</button></div>`,
  /** <Progress value={40} label="アップロード" /> */
  progress: `<div role="progressbar" aria-label="アップロード" aria-valuemin="0" aria-valuemax="100" aria-valuenow="40" class="nv-progress" style="--value: 40"></div>`,
  /** <Progress label="読み込み中" /> */
  progressIndeterminate: `<div role="progressbar" aria-label="読み込み中" class="nv-progress nv-progress--indeterminate"></div>`,
  /** <Spinner /> */
  spinner: `<span role="status" class="nv-spinner"><span class="nv-visually-hidden">Loading</span></span>`,
  /** <Slider aria-label="音量" value={30} /> */
  slider: `<input type="range" class="nv-slider" min="0" max="100" value="30" style="--_pct: 30%" aria-label="音量">`,
  /** <Tooltip id="tip" text="コピー"><button type="button" aria-describedby="tip">C</button></Tooltip> */
  tooltip: `<span class="nv-tooltip"><button type="button" aria-describedby="tip">C</button><span role="tooltip" id="tip" class="nv-tooltip__bubble">コピー</span></span>`,
  /** <Divider label="または" /> */
  divider: `<div role="separator" class="nv-divider nv-divider--label"><span>または</span></div>`,
  /** <Fab label="新規作成" extended /> */
  fab: `<button type="button" class="nv-fab nv-fab--extended">${PLUS}<span>新規作成</span></button>`,
  /** <SearchField label="記事を検索" name="q" /> */
  search: `<div class="nv-search">${SEARCH}<input type="search" class="nv-input" aria-label="記事を検索" name="q"></div>`,
  /** <IconNav label="アプリ"><IconNavLink href="/" icon="home" current>ホーム</IconNavLink></IconNav> */
  iconNav: `<nav aria-label="アプリ" class="nv-iconnav nv-iconnav--bottom nv-glass"><ul><li><a class="nv-iconnav__link" aria-current="page" href="/">${HOME}<span>ホーム</span></a></li></ul></nav>`,
  /** <Carousel label="特集" per={2}><CarouselItem>A</CarouselItem></Carousel> */
  carousel: `<section class="nv-carousel" aria-roledescription="carousel" aria-label="特集" style="--_per: 2"><div class="nv-carousel__controls"><button type="button" class="nv-carousel__prev" aria-label="Previous">${ARROW}</button><button type="button" class="nv-carousel__next" aria-label="Next">${ARROW}</button></div><div class="nv-carousel__track" tabindex="0"><div class="nv-carousel__item">A</div></div></section>`,
  /** <Popover id="help">内容</Popover> */
  popover: `<div id="help" popover="auto" class="nv-popover nv-glass">内容</div>`,
  /** <Menu label="記事の操作" id="m" popover="auto"><MenuItem>編集する</MenuItem><MenuSeparator /></Menu> */
  menuPopover: `<div role="menu" aria-label="記事の操作" class="nv-menu nv-glass" id="m" popover="auto"><button type="button" role="menuitem" class="nv-menu__item">編集する</button><div role="separator" class="nv-menu__sep"></div></div>`,
  /** <PasswordInput label="パスワード" id="pw" autocomplete="current-password" /> */
  password: `<div class="nv-field"><label class="nv-field__label" for="pw">パスワード</label><div class="nv-password"><input id="pw" class="nv-input" type="password" autocomplete="current-password"><button type="button" class="nv-password__toggle" aria-label="Show password" aria-pressed="false" aria-controls="pw">${EYE}${EYE_OFF}</button></div></div>`,
  /** <NumberInput label="数量" id="qty" min={1} max={9} /> */
  number: `<div class="nv-field"><label class="nv-field__label" for="qty">数量</label><div class="nv-number"><button type="button" class="nv-number__dec" tabindex="-1" aria-label="Decrease" aria-controls="qty">${MINUS}</button><input id="qty" class="nv-input" type="number" min="1" max="9"><button type="button" class="nv-number__inc" tabindex="-1" aria-label="Increase" aria-controls="qty">${PLUS}</button></div></div>`,
  /** <OtpInput label="確認コード" id="code" length={6} /> */
  otp: `<div class="nv-field"><label class="nv-field__label" for="code">確認コード</label><input id="code" class="nv-input nv-otp" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*" style="--_len: 6"></div>`,
  /** <Segmented label="表示"><Segment label="一覧" name="view" value="list" /></Segmented> */
  segmented: `<div role="radiogroup" aria-label="表示" class="nv-segmented"><label class="nv-segmented__item"><input class="nv-visually-hidden" type="radio" name="view" value="list"><span>一覧</span></label></div>`,
  /** <Combobox label="都市" id="city" options={[{ value: 'tokyo', label: '東京' }, { value: 'osaka', label: '大阪', disabled: true }]} /> */
  combobox: `<div class="nv-field"><label class="nv-field__label" for="city">都市</label><div class="nv-combobox"><input id="city" class="nv-input" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="city-list" autocomplete="off"><div id="city-list" role="listbox" class="nv-combobox__list" aria-label="Suggestions" hidden=""><div id="city-opt-0" role="option" class="nv-combobox__option" data-value="tokyo" aria-selected="false">東京</div><div id="city-opt-1" role="option" class="nv-combobox__option" data-value="osaka" aria-selected="false" aria-disabled="true">大阪</div></div></div></div>`,
  /** <Timeline><TimelineItem tone="mint" time="2026.12.19" datetime="2026-12-19" title="0.6.0 を公開">部品を足した</TimelineItem><TimelineItem tone="muted" title="次の版" /></Timeline> */
  timeline: `<ol class="nv-timeline"><li class="nv-timeline__item"><span class="nv-dot nv-dot--mint" aria-hidden="true"></span><time class="nv-meta" datetime="2026-12-19">2026.12.19</time><p class="nv-timeline__title">0.6.0 を公開</p><div class="nv-timeline__body">部品を足した</div></li><li class="nv-timeline__item"><span class="nv-dot nv-dot--muted" aria-hidden="true"></span><p class="nv-timeline__title">次の版</p><div class="nv-timeline__body"></div></li></ol>`,
  /** <Toolbar label="書式"><Button variant="ghost" aria-pressed="true">太字</Button><ToolbarSeparator /><Button variant="ghost">リンク</Button></Toolbar> */
  toolbar: `<div role="toolbar" aria-label="書式" class="nv-toolbar"><button type="button" class="nv-button nv-button--ghost" aria-pressed="true">太字</button><div role="separator" aria-orientation="vertical" class="nv-toolbar__sep"></div><button type="button" class="nv-button nv-button--ghost">リンク</button></div>`,
  /** <PageHeader eyebrow="会社情報" title="Company" lead="説明" /> */
  pageHeader: `<header class="nv-page-header"><span class="nv-tag"><span class="nv-dot nv-dot--mint" aria-hidden="true"></span>会社情報</span><h1 class="nv-heading nv-page-header__title">Company</h1><p class="nv-page-header__lead">説明</p></header>`,
  /** <SectionHeader title="新着" lead="説明"><Button href="/all" variant="tint" arrow>すべて</Button></SectionHeader> */
  sectionHeader: `<div class="nv-section-header"><div class="nv-section-header__text"><h2 class="nv-heading nv-section-header__title">新着</h2><p class="nv-section-header__lead">説明</p></div><a class="nv-button nv-button--tint" href="/all">すべて<span class="nv-arrow">${ARROW}</span></a></div>`,
  /** <SectionHeader level={3} title="小見出し" /> */
  sectionHeaderPlain: `<div class="nv-section-header"><div class="nv-section-header__text"><h3 class="nv-heading nv-section-header__title">小見出し</h3></div></div>`,
  /** <DescriptionList><DescriptionItem term="資本金">100 万円</DescriptionItem></DescriptionList> */
  descriptionList: `<dl class="nv-dl"><div class="nv-dl__row"><dt class="nv-dl__term">資本金</dt><dd class="nv-dl__desc">100 万円</dd></div><div class="nv-dl__row"><dt class="nv-dl__term">設立</dt><dd class="nv-dl__desc">2024年</dd></div></dl>`,
  /** <Hero eyebrow="Novalumo" title="技術で、よろこびを" lead="説明" decor><Button href="/contact">相談する</Button></Hero> */
  table: `<div class="nv-table" role="region" aria-label="請求書" tabindex="0"><table><thead><tr><th>請求日</th><th class="nv-table__num">金額</th></tr></thead><tbody><tr><td>2026-12-01</td><td class="nv-table__num">11,000 円</td></tr></tbody></table></div>`,
  hero: `<section class="nv-hero nv-hero--decor"><div class="nv-hero__text"><span class="nv-tag"><span class="nv-dot nv-dot--mint" aria-hidden="true"></span>Novalumo</span><h1 class="nv-heading nv-hero__title">技術で、よろこびを</h1><p class="nv-hero__lead">説明</p></div><a class="nv-button" href="/contact">相談する</a></section>`,
  /** <Hero align="center" title="見出し" /> */
  heroCenter: `<section class="nv-hero nv-hero--center"><div class="nv-hero__text"><h1 class="nv-heading nv-hero__title">見出し</h1></div></section>`,
  /** <Cta title="ご相談ください" lead="説明"><Button href="/contact">お問い合わせ</Button></Cta> */
  cta: `<section class="nv-cta"><div class="nv-cta__text"><h2 class="nv-heading nv-cta__title">ご相談ください</h2><p class="nv-cta__lead">説明</p></div><a class="nv-button" href="/contact">お問い合わせ</a></section>`,
  /** <Cta level={3} tone="sky" title="小さな帯" /> */
  ctaTone: `<section class="nv-cta nv-cta--sky"><div class="nv-cta__text"><h3 class="nv-heading nv-cta__title">小さな帯</h3></div></section>`,
  /** <Slide eyebrow="第 2 章" title="設計" lead="説明"><p>本文</p></Slide> */
  slide: `<section class="nv-slide"><header class="nv-slide__head"><span class="nv-tag"><span class="nv-dot nv-dot--mint" aria-hidden="true"></span>第 2 章</span><h2 class="nv-heading nv-slide__title">設計</h2><p class="nv-slide__lead">説明</p></header><div class="nv-slide__body"><p>本文</p></div></section>`,
  /** <Slide layout="cover" tone="brand" decor title="技術で、よろこびを" /> */
  slideCover: `<section class="nv-slide nv-slide--cover nv-slide--brand nv-slide--decor"><header class="nv-slide__head"><h1 class="nv-heading nv-slide__title">技術で、よろこびを</h1></header><div class="nv-slide__body"></div></section>`,
  /** <Slide layout="section" tone="sky" level={3} title="はじめに" /> */
  slideSection: `<section class="nv-slide nv-slide--section nv-slide--sky"><header class="nv-slide__head"><h3 class="nv-heading nv-slide__title">はじめに</h3></header><div class="nv-slide__body"></div></section>`,
  /** <Slide tone="muted"><p>本文</p></Slide> */
  slideBare: `<section class="nv-slide nv-slide--muted"><div class="nv-slide__body"><p>本文</p></div></section>`,
  /** <SlideColumns ratio="2:1"><div>左</div><div>右</div></SlideColumns> */
  slideColumns: `<div class="nv-slide__columns nv-slide__columns--2-1"><div>左</div><div>右</div></div>`,
  /** <SlideFooter label="Novalumo" page={3} total={12} /> */
  slideFooter: `<footer class="nv-slide__footer"><span>Novalumo</span><span class="nv-slide__page"><span aria-hidden="true">3 / 12</span><span class="nv-visually-hidden">Slide 3 of 12</span></span></footer>`,
  /** <SlideFooter page={4} /> */
  slideFooterPage: `<footer class="nv-slide__footer"><span class="nv-slide__page"><span aria-hidden="true">4</span><span class="nv-visually-hidden">Slide 4</span></span></footer>`,
  /** <FeatureGrid><Feature title="設計" icon="home" tone="mint">説明</Feature></FeatureGrid> */
  feature: `<div class="nv-feature-grid"><div class="nv-feature"><span class="nv-feature__icon nv-feature__icon--mint">${HOME}</span><h3 class="nv-heading nv-feature__title">設計</h3><div class="nv-feature__text">説明</div></div></div>`,
  /** <Feature level={4} title="既定" /> */
  featurePlain: `<div class="nv-feature"><span class="nv-feature__icon">${CHECK}</span><h4 class="nv-heading nv-feature__title">既定</h4><div class="nv-feature__text"></div></div>`,
  /** <FeatureGrid divided><Feature level={4} title="既定" /></FeatureGrid> */
  featureGridDivided: `<div class="nv-feature-grid nv-feature-grid--divided"><div class="nv-feature"><span class="nv-feature__icon">${CHECK}</span><h4 class="nv-heading nv-feature__title">既定</h4><div class="nv-feature__text"></div></div></div>`,
  /** <SectionHeader eyebrow="Service" title="事業紹介" /> */
  sectionHeaderEyebrow: `<div class="nv-section-header"><div class="nv-section-header__text"><span class="nv-tag"><span class="nv-dot nv-dot--mint" aria-hidden="true"></span>Service</span><h2 class="nv-heading nv-section-header__title">事業紹介</h2></div></div>`,
  /** <Band bleed><p>本文</p></Band> */
  bandBleed: `<section class="nv-band nv-band--bleed"><p>本文</p></section>`,
  /** <Hero cover title="見出し" /> */
  heroCover: `<section class="nv-hero nv-hero--cover"><div class="nv-hero__text"><h1 class="nv-heading nv-hero__title">見出し</h1></div></section>`,
  /** <Band><p>本文</p></Band> */
  band: `<section class="nv-band"><p>本文</p></section>`,
  /** <Band tone="ink"><p>本文</p></Band> */
  bandInk: `<section class="nv-band nv-band--ink" data-theme="dark"><p>本文</p></section>`,
  /** <Split><p>文</p><Media><span>図</span></Media></Split> */
  split: `<div class="nv-split"><div class="nv-split__inner"><p>文</p><div class="nv-media"><span>図</span></div></div></div>`,
  /** <Split reverse><p>文</p><Media ratio="circle" decor><span>図</span></Media></Split> */
  splitReverse: `<div class="nv-split nv-split--reverse"><div class="nv-split__inner"><p>文</p><div class="nv-media nv-media--circle nv-media--decor"><span>図</span></div></div></div>`,
  /** <Form action="/send" method="post"><FormRow><p>姓</p><p>名</p></FormRow><FormActions><Button type="submit">送信</Button></FormActions></Form> */
  form: `<form class="nv-form" action="/send" method="post"><div class="nv-form__row"><p>姓</p><p>名</p></div><div class="nv-form__actions"><button type="submit" class="nv-button">送信</button></div></form>`,
  /** <Prose size="lg"><p>本文</p></Prose> */
  prose: `<div class="nv-prose nv-prose--lg"><p>本文</p></div>`,
  /** <Toc label="目次" title="Contents" items={tocItems} /> */
  toc: `<nav class="nv-toc" aria-label="目次">${tocHTML(tocItems, { label: '目次', title: 'Contents' })}</nav>`,
  /** <Toc label="目次" items={tocItems} collapsible /> */
  tocCollapsible: `<nav class="nv-toc" aria-label="目次">${tocHTML(tocItems, { label: '目次', collapsible: true })}</nav>`,
  /** <Tree label="ファイル" items={treeItems} value="src/tree.ts" /> */
  tree: `<div role="tree" aria-label="ファイル" class="nv-tree" data-nv-value="src/tree.ts">${treeHTML(treeItems, 'src/tree.ts')}</div>`,
  /** <CommandPalette id="cmd" items={commandItems} placeholder="何をしますか" hotkey="k" /> */
  commandPalette: `<dialog id="cmd" class="nv-command nv-glass" aria-label="Commands" data-nv-hotkey="k">${commandHTML({ id: 'cmd', items: commandItems, placeholder: '何をしますか' })}</dialog>`,
  /** <Calendar id="cal" value="2026-12-19" today="2026-12-19" min="2026-12-03" /> */
  /** <ItemList><Item title="デザイントークン" href="/b/1" meta="example.com" media={<Icon name="file" />} actions={<Button variant="ghost" iconOnly aria-label="お気に入り" aria-pressed="true"><Icon name="heart" /></Button>}><span>design</span></Item><Item title="短い題名" /></ItemList> */
  items: `<ul class="nv-items"><li class="nv-item"><span class="nv-item__media">${FILE}</span><div class="nv-item__body"><p class="nv-item__title"><a class="nv-item__link" href="/b/1">デザイントークン</a></p><p class="nv-meta">example.com</p><span>design</span></div><div class="nv-item__actions"><button type="button" class="nv-button nv-button--ghost nv-button--icon" aria-label="お気に入り" aria-pressed="true">${HEART}</button></div></li><li class="nv-item"><div class="nv-item__body"><p class="nv-item__title">短い題名</p></div></li></ul>`,
  /** <Empty icon="bookmark" title="ブックマークはまだありません">右下の＋から追加できます</Empty> */
  empty: `<div class="nv-empty"><span class="nv-empty__icon" aria-hidden="true">${BOOKMARK}</span><p class="nv-empty__title">ブックマークはまだありません</p><div class="nv-empty__body">右下の＋から追加できます</div></div>`,
  /** <Empty title="一致するものはありません" /> */
  emptyPlain: `<div class="nv-empty"><p class="nv-empty__title">一致するものはありません</p><div class="nv-empty__body"></div></div>`,
  /** <TagInput label="タグ" id="tags" name="tags" value={['design']} suggestions={['design', 'react']} placeholder="タグを入力して改行" /> */
  tagInput: `<div class="nv-field"><label class="nv-field__label" for="tags">タグ</label><div class="nv-taginput" data-nv-value="design" data-nv-suggestions="design,react" data-nv-name="tags" data-nv-remove="Remove {tag}" data-nv-add="Add {tag}"><ul class="nv-taginput__list">${tagListHTML(['design'], TAG_LABELS, 'tags')}</ul><input id="tags" class="nv-input" placeholder="タグを入力して改行" autocomplete="off"><div class="nv-taginput__suggestions" role="group" aria-label="Suggestions">${tagSuggestionsHTML(['design'], ['design', 'react'], TAG_LABELS)}</div></div></div>`,
  /** <Sidebar><SidebarBrand href="/">Keeploft</SidebarBrand><SidebarSection label="ライブラリ"><SidebarLink href="/" icon="bookmark" current>すべて</SidebarLink><SidebarLink href="/notes">ノート</SidebarLink></SidebarSection><SidebarSection><SidebarLink href="/import">インポート</SidebarLink></SidebarSection><SidebarFooter>山田</SidebarFooter></Sidebar> */
  sidebar: `<nav class="nv-sidebar" aria-label="Main"><a class="nv-sidebar__brand" href="/">Keeploft</a><div class="nv-sidebar__section"><p class="nv-sidebar__label">ライブラリ</p><ul class="nv-sidebar__links"><li><a class="nv-sidebar__link" href="/" aria-current="page">${BOOKMARK}すべて</a></li><li><a class="nv-sidebar__link" href="/notes">ノート</a></li></ul></div><div class="nv-sidebar__section"><ul class="nv-sidebar__links"><li><a class="nv-sidebar__link" href="/import">インポート</a></li></ul></div><div class="nv-sidebar__footer">山田</div></nav>`,
  /** <Menu label="並べ替え"><MenuItem checked>新しい順</MenuItem><MenuItem checked={false}>タイトル順</MenuItem><MenuItem icon="logout">サインアウト</MenuItem></Menu> */
  menuChoice: `<div role="menu" aria-label="並べ替え" class="nv-menu nv-glass"><button type="button" role="menuitemradio" aria-checked="true" class="nv-menu__item">新しい順</button><button type="button" role="menuitemradio" aria-checked="false" class="nv-menu__item">タイトル順</button><button type="button" role="menuitem" class="nv-menu__item">${LOGOUT}サインアウト</button></div>`,
  /** <Card tone="yellow">メモ</Card> */
  cardNote: `<article class="nv-card nv-card--yellow">メモ</article>`,
  calendar: `<div id="cal" class="nv-calendar" role="group" aria-label="Date" data-nv-value="2026-12-19" data-nv-today="2026-12-19" data-nv-min="2026-12-03">${calendarHTML({ id: 'cal', value: '2026-12-19', today: '2026-12-19', min: '2026-12-03' })}</div>`,
  /** <Button size="xl" variant="tint" note="50 分">座り始める</Button> */
  buttonNote: `<button type="button" class="nv-button nv-button--tint nv-button--xl"><span class="nv-button__text">座り始める<small>50 分</small></span></button>`,
  /** <Alert variant="warning">接続が切れています</Alert> */
  alertText: `<div class="nv-alert nv-alert--warning" role="note">${svg(iconPaths.info)}<span>接続が切れています</span></div>`,
  /** <Avatar name="noba" /> */
  avatarInitial: `<span class="nv-avatar" role="img" aria-label="noba">N</span>`,
  /** <Stat icon="flame" value={42} unit="分" label="座っていた時間">先週より 8 分短い</Stat> */
  statNote: `<div class="nv-stat"><span class="nv-stat__icon" aria-hidden="true">${svg(iconPaths.flame)}</span><span class="nv-stat__value">42<small>分</small></span><span class="nv-stat__label">座っていた時間</span><span class="nv-stat__note">先週より 8 分短い</span></div>`,
  /** <Stat inline iconNode={'🔥'} value={7} label="連続日数" /> */
  statInline: `<div class="nv-stat nv-stat--inline"><span class="nv-stat__icon" aria-hidden="true">🔥</span><span class="nv-stat__value">7</span><span class="nv-visually-hidden">連続日数</span></div>`,
  /** <ItemList variant="cards"><Item title="首を回す" value="+10" onPress={() => {}} /><Item title="水を飲む" done media={<Icon name="file" />} disabled onPress={() => {}} /><Item title="歩く" done href="/walk" /></ItemList> */
  itemsCards: `<ul class="nv-items nv-items--cards"><li class="nv-item"><div class="nv-item__body"><p class="nv-item__title"><button type="button" class="nv-item__link">首を回す</button></p></div><span class="nv-item__value">+10</span></li><li class="nv-item nv-item--done"><span class="nv-item__media">${CHECK}</span><div class="nv-item__body"><p class="nv-item__title"><button type="button" class="nv-item__link" disabled>水を飲む<span class="nv-visually-hidden">Done</span></button></p></div></li><li class="nv-item nv-item--done"><span class="nv-item__media">${CHECK}</span><div class="nv-item__body"><p class="nv-item__title"><a class="nv-item__link" href="/walk">歩く<span class="nv-visually-hidden">Done</span></a></p></div></li></ul>`,
  /** <ItemList ordered><Item title="開発部" value="82 点" current /><Item title="営業部" value="80 点" /></ItemList> */
  itemsRanked: `<ol class="nv-items nv-items--ranked"><li class="nv-item" aria-current="true"><div class="nv-item__body"><p class="nv-item__title">開発部</p></div><span class="nv-item__value">82 点</span></li><li class="nv-item"><div class="nv-item__body"><p class="nv-item__title">営業部</p></div><span class="nv-item__value">80 点</span></li></ol>`,
  /** <Empty title="今日はお休みです" iconNode={'🌙'} /> */
  emptyIcon: `<div class="nv-empty"><span class="nv-empty__icon" aria-hidden="true">🌙</span><p class="nv-empty__title">今日はお休みです</p><div class="nv-empty__body"></div></div>`,
  /** <Sidebar fixed><SidebarSection><SidebarLink href="/" iconNode={'🌙'}>今日</SidebarLink></SidebarSection></Sidebar> */
  sidebarFixed: `<nav class="nv-sidebar nv-sidebar--fixed" aria-label="Main"><div class="nv-sidebar__section"><ul class="nv-sidebar__links"><li><a class="nv-sidebar__link" href="/">🌙今日</a></li></ul></div></nav>`,
  /** <Menu label="アカウント" showLabel><MenuItem href="/settings" icon="gear">設定</MenuItem></Menu> */
  menuLabel: `<div role="menu" aria-label="アカウント" class="nv-menu nv-glass"><p class="nv-menu__label" aria-hidden="true">アカウント</p><a role="menuitem" class="nv-menu__item" href="/settings">${svg(iconPaths.gear)}設定</a></div>`,
  /** <Dialog id="nv-d" title="記録する" closable>本文</Dialog> */
  dialogClosable: `<dialog id="nv-d" class="nv-dialog nv-glass" aria-labelledby="nv-d-title"><div class="nv-dialog__head"><h2 class="nv-dialog__title" id="nv-d-title">記録する</h2><button type="button" class="nv-button nv-button--ghost nv-button--icon nv-dialog__close" aria-label="Close">${svg(iconPaths.close)}</button></div>本文</dialog>`,
  /** <Dialog id="nv-d" title="記録する" full busy glass={false} actions={<Button>保存</Button>}>本文</Dialog> */
  dialogFull: `<dialog id="nv-d" class="nv-dialog nv-dialog--full" aria-labelledby="nv-d-title" aria-busy="true"><h2 class="nv-dialog__title" id="nv-d-title">記録する</h2><div class="nv-dialog__body">本文</div><div class="nv-dialog__actions"><button type="button" class="nv-button">保存</button></div></dialog>`,
  /** <Toast variant="danger" title="保存できませんでした">もう一度お試しください</Toast> */
  toastTitled: `<div role="alert" class="nv-toast nv-toast--danger nv-toast--titled nv-glass">${BANG}<div class="nv-toast__text"><p class="nv-toast__title">保存できませんでした</p><span>もう一度お試しください</span></div></div>`,
  /** <ToastGroup placement="top"><Toast variant="success">保存しました</Toast></ToastGroup> */
  toastGroup: `<div role="region" aria-label="Notifications" aria-live="polite" class="nv-toasts nv-toasts--top"><div role="status" class="nv-toast nv-toast--success nv-glass">${CHECK}保存しました</div></div>`,
  /** <Progress value={80} label="残り時間（少ない）" tone="warning" size="lg" /> */
  progressTone: `<div role="progressbar" aria-label="残り時間（少ない）" aria-valuemin="0" aria-valuemax="100" aria-valuenow="80" class="nv-progress nv-progress--warning nv-progress--lg" style="--value: 80"></div>`,
  /** <Heatmap label="12 月" columns={['月', '火']} items={heatmapItems} /> */
  heatmap: `<div role="group" aria-label="12 月" class="nv-heatmap" style="--_cols: 2">${heatmapHTML(heatmapItems, ['月', '火'])}</div>`,
  /** <BarChart label="歩数" items={barItems} /> */
  barChart: `<ul aria-label="歩数" class="nv-bars">${barChartHTML(barItems)}</ul>`,
  /** <Gauge label="座っている時間" value={45} max={50} text="45:00" note="/ 50:00" tone="warning" /> */
  gauge: `<div role="meter" aria-label="座っている時間" aria-valuemin="0" aria-valuemax="50" aria-valuenow="45" aria-valuetext="45:00 / 50:00" class="nv-gauge nv-gauge--warning" style="--value: 90"><span class="nv-gauge__label">座っている時間</span><span class="nv-gauge__value">45:00<small>/ 50:00</small></span></div>`,
  /** <Choice title="在宅" name="place" value="home" icon="home" /> */
  choiceIcon: `<label class="nv-choice"><input class="nv-visually-hidden" type="radio" name="place" value="home"><span class="nv-choice__icon" aria-hidden="true">${HOME}</span><strong>在宅</strong></label>`,
  /** <TagInput id="tags" aria-label="タグ" value={['design']} max={3} addOnBlur /> */
  tagInputBare: `<div class="nv-field"><div class="nv-taginput" data-nv-value="design" data-nv-remove="Remove {tag}" data-nv-add="Add {tag}" data-nv-max="3" data-nv-blur=""><ul class="nv-taginput__list">${tagListHTML(['design'], TAG_LABELS)}</ul><input id="tags" class="nv-input" aria-label="タグ" autocomplete="off"><div class="nv-taginput__suggestions" role="group" aria-label="Suggestions"></div></div></div>`,
} as const;

export type CaseName = keyof typeof cases;
export const caseNames = Object.keys(cases) as CaseName[];
