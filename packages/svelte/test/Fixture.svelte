<script lang="ts">
  import { barItems, commandItems, heatmapItems, tocItems, treeItems, type CaseName } from '../../../test/parity/cases.ts';
  import {
    Calendar,
    Empty, ToastGroup, Heatmap, BarChart, Gauge, Dialog, Icon, Item, ItemList, Sidebar, SidebarBrand, SidebarFooter, SidebarLink, SidebarSection, TagInput,
    Combobox,
    Segment,
    Segmented,
    NumberInput,
    OtpInput,
    PasswordInput,
    Accordion, Alert, Menu, MenuItem, MenuSeparator, Popover, Carousel, CarouselItem, IconNav, IconNavLink, Chip, ChipGroup, Divider, Fab, Progress, SearchField, Slider, Spinner, Tooltip, Avatar, Breadcrumb, Button, Card, CardMedia, CardText, CardTitle, Checkbox, Choice, Footer, FooterBrand, FooterNav, Input,
    LinkGroup, LinkGroupItem, ListItem, Timeline, TimelineItem, Toolbar, ToolbarSeparator, Tree, Prose, Toc, PageHeader, SectionHeader, DescriptionList, DescriptionItem, Table, Hero, Cta, Slide, SlideColumns, SlideFooter, Feature, FeatureGrid, Band, Split, Media, Form, FormRow, FormActions, CommandPalette, Navbar, NavbarActions, NavbarBrand, NavbarDropdown, NavbarLink, NavbarLinks, Notice, SocialLink, SocialLinks, LocaleProvider, Pagination, Ring, Select, Stat, Steps, Switch, Tabs, Tag, Toast,
  } from '../src/lib/index.ts';

  /** Built the same way as test/parity/cases.ts */
  let { name }: { name: CaseName } = $props();
</script>

{#if name === 'button'}<Button>送る</Button>
{:else if name === 'buttonLink'}<Button href="/next" variant="tint" arrow>次へ</Button>
{:else if name === 'tag'}<Tag tone="mint">公開中</Tag>
{:else if name === 'tagLink'}<Tag href="/tags/astro">Astro</Tag>
{:else if name === 'tagIcon'}<Tag tone="success" icon="check">完了</Tag>
{:else if name === 'tagIconNode'}<Tag href="/tags/hot">{#snippet iconSnippet()}🔥{/snippet}人気</Tag>
{:else if name === 'card'}<Card tone="sky" arrow><CardTitle href="/a">見出し</CardTitle><CardText>本文</CardText></Card>
{:else if name === 'cardPlain'}<Card tone="plain"><CardMedia>画像</CardMedia><CardTitle href="/a">見出し</CardTitle></Card>
{:else if name === 'alert'}<Alert variant="success" title="保存しました">内容</Alert>
{:else if name === 'input'}<Input id="email" label="メール" hint="仕事用" error="形式が違います" required />
{:else if name === 'select'}<Select id="region" label="地域" options={[{ value: 'jp', label: '日本' }]} />
{:else if name === 'checkbox'}<Checkbox label="同意する" name="agree" />
{:else if name === 'choice'}<Choice title="月額" description="毎月払う" name="plan" value="monthly" />
{:else if name === 'switch'}<Switch aria-label="通知" checked />
{:else if name === 'tabs'}<Tabs label="期間" items={[{ value: 'm', label: '月' }, { value: 'y', label: '年' }]} value="y" />
{:else if name === 'navbar'}<Navbar><NavbarLinks><NavbarLink href="/" current>ホーム</NavbarLink></NavbarLinks></Navbar>
{:else if name === 'navbarBar'}<Navbar variant="bar" center label="サイト"><NavbarBrand href="/">Novalumo</NavbarBrand><NavbarLinks><NavbarLink href="/a">A</NavbarLink></NavbarLinks><NavbarActions><Button>B</Button></NavbarActions></Navbar>
{:else if name === 'navbarCorporate'}<Navbar variant="corporate"><NavbarLinks><NavbarLink href="/" current>ホーム</NavbarLink></NavbarLinks></Navbar>
{:else if name === 'footerCorporate'}<Footer variant="corporate"><FooterBrand>ロゴ</FooterBrand></Footer>
{:else if name === 'navbarDropdown'}<NavbarDropdown label="製品" mega><LinkGroup title="アプリ"><LinkGroupItem href="/x" description="説明">X</LinkGroupItem></LinkGroup></NavbarDropdown>
{:else if name === 'social'}<SocialLinks><SocialLink network="github" href="https://github.com/novalumo" /></SocialLinks>
{:else if name === 'footer'}<Footer tone="ink"><FooterBrand>ロゴ</FooterBrand><FooterNav><LinkGroup title="会社"><LinkGroupItem href="/about">概要</LinkGroupItem></LinkGroup></FooterNav>{#snippet bottom()}<p>© Novalumo</p>{/snippet}</Footer>
{:else if name === 'breadcrumb'}<Breadcrumb items={[{ label: 'ホーム', href: '/' }, { label: 'お知らせ' }]} />
{:else if name === 'pagination'}<Pagination current={6} total={12} href={(p) => `/p/${p}`} />
{:else if name === 'paginationPrevNext'}<Pagination current={1} total={2} href={(p) => `/p/${p}`} prevNext />
{:else if name === 'paginationJa'}<LocaleProvider locale="ja"><Pagination current={1} total={2} href={(p) => `/p/${p}`} prevNext /></LocaleProvider>
{:else if name === 'steps'}<Steps current={2} items={[{ title: '入力', description: '内容を書く' }, { title: '確認' }, { title: '完了' }]} />
{:else if name === 'listItem'}<ListItem href="/n/1" title="お知らせ" meta="2026.12.18" />
{:else if name === 'notice'}<Notice href="/info" tone="warning">年末年始の休業</Notice>
{:else if name === 'avatar'}<Avatar tone="peach" size={40} name="ノバ">ノ</Avatar>
{:else if name === 'ring'}<Ring value={72} />
{:else if name === 'stat'}<Stat value={98} unit="%" label="満足度" />
{:else if name === 'accordion'}<Accordion summary="質問">答え</Accordion>
{:else if name === 'toast'}<Toast>コピーしました</Toast>
{:else if name === 'chips'}<ChipGroup label="絞り込み"><Chip selected>Astro</Chip><Chip>Vue</Chip></ChipGroup>
{:else if name === 'progress'}<Progress value={40} label="アップロード" />
{:else if name === 'progressIndeterminate'}<Progress label="読み込み中" />
{:else if name === 'spinner'}<Spinner />
{:else if name === 'slider'}<Slider aria-label="音量" value={30} />
{:else if name === 'tooltip'}<Tooltip id="tip" text="コピー"><button type="button" aria-describedby="tip">C</button></Tooltip>
{:else if name === 'divider'}<Divider label="または" />
{:else if name === 'fab'}<Fab label="新規作成" extended />
{:else if name === 'search'}<SearchField label="記事を検索" name="q" />
{:else if name === 'iconNav'}<IconNav label="アプリ"><IconNavLink href="/" icon="home" current>ホーム</IconNavLink></IconNav>
{:else if name === 'carousel'}<Carousel label="特集" per={2}><CarouselItem>A</CarouselItem></Carousel>
{:else if name === 'popover'}<Popover id="help">内容</Popover>
{:else if name === 'menuPopover'}<Menu label="記事の操作" id="m" popover="auto"><MenuItem>編集する</MenuItem><MenuSeparator /></Menu>
{:else if name === 'password'}<PasswordInput label="パスワード" id="pw" autocomplete="current-password" />
{:else if name === 'number'}<NumberInput label="数量" id="qty" min={1} max={9} />
{:else if name === 'otp'}<OtpInput label="確認コード" id="code" length={6} />
{:else if name === 'segmented'}<Segmented label="表示"><Segment label="一覧" name="view" value="list" /></Segmented>
{:else if name === 'combobox'}<Combobox label="都市" id="city" options={[{ value: 'tokyo', label: '東京' }, { value: 'osaka', label: '大阪', disabled: true }]} />
{:else if name === 'items'}<ItemList><Item title="デザイントークン" href="/b/1" meta="example.com">{#snippet media()}<Icon name="file" />{/snippet}{#snippet actions()}<Button variant="ghost" iconOnly aria-label="お気に入り" aria-pressed="true"><Icon name="heart" /></Button>{/snippet}<span>design</span></Item><Item title="短い題名" /></ItemList>
{:else if name === 'empty'}<Empty icon="bookmark" title="ブックマークはまだありません">右下の＋から追加できます</Empty>
{:else if name === 'emptyPlain'}<Empty title="一致するものはありません" />
{:else if name === 'tagInput'}<TagInput label="タグ" id="tags" name="tags" value={['design']} suggestions={['design', 'react']} placeholder="タグを入力して改行" />
{:else if name === 'sidebar'}<Sidebar><SidebarBrand href="/">Keeploft</SidebarBrand><SidebarSection label="ライブラリ"><SidebarLink href="/" icon="bookmark" current>すべて</SidebarLink><SidebarLink href="/notes">ノート</SidebarLink></SidebarSection><SidebarSection><SidebarLink href="/import">インポート</SidebarLink></SidebarSection><SidebarFooter>山田</SidebarFooter></Sidebar>
{:else if name === 'menuChoice'}<Menu label="並べ替え"><MenuItem checked>新しい順</MenuItem><MenuItem checked={false}>タイトル順</MenuItem><MenuItem icon="logout">サインアウト</MenuItem></Menu>
{:else if name === 'cardNote'}<Card tone="yellow">メモ</Card>
{:else if name === 'calendar'}<Calendar id="cal" value="2026-12-19" today="2026-12-19" min="2026-12-03" />
{:else if name === 'commandPalette'}<CommandPalette id="cmd" items={commandItems} placeholder="何をしますか" hotkey="k" />
{:else if name === 'tree'}<Tree label="ファイル" items={treeItems} value="src/tree.ts" />
{:else if name === 'pageHeader'}<PageHeader eyebrow="会社情報" title="Company" lead="説明" />
{:else if name === 'sectionHeader'}<SectionHeader title="新着" lead="説明"><Button href="/all" variant="tint" arrow>すべて</Button></SectionHeader>
{:else if name === 'sectionHeaderPlain'}<SectionHeader level={3} title="小見出し" />
{:else if name === 'table'}<Table label="請求書"><thead><tr><th>請求日</th><th class="nv-table__num">金額</th></tr></thead><tbody><tr><td>2026-12-01</td><td class="nv-table__num">11,000 円</td></tr></tbody></Table>
{:else if name === 'descriptionList'}<DescriptionList><DescriptionItem term="資本金">100 万円</DescriptionItem><DescriptionItem term="設立">2024年</DescriptionItem></DescriptionList>
{:else if name === 'hero'}<Hero eyebrow="Novalumo" title="技術で、よろこびを" lead="説明" decor><Button href="/contact">相談する</Button></Hero>
{:else if name === 'heroCenter'}<Hero align="center" title="見出し" />
{:else if name === 'cta'}<Cta title="ご相談ください" lead="説明"><Button href="/contact">お問い合わせ</Button></Cta>
{:else if name === 'ctaTone'}<Cta level={3} tone="sky" title="小さな帯" />
{:else if name === 'slide'}<Slide eyebrow="第 2 章" title="設計" lead="説明"><p>本文</p></Slide>
{:else if name === 'slideCover'}<Slide layout="cover" tone="brand" decor title="技術で、よろこびを" />
{:else if name === 'slideSection'}<Slide layout="section" tone="sky" level={3} title="はじめに" />
{:else if name === 'slideBare'}<Slide tone="muted"><p>本文</p></Slide>
{:else if name === 'slideColumns'}<SlideColumns ratio="2:1"><div>左</div><div>右</div></SlideColumns>
{:else if name === 'slideFooter'}<SlideFooter label="Novalumo" page={3} total={12} />
{:else if name === 'slideFooterPage'}<SlideFooter page={4} />
{:else if name === 'feature'}<FeatureGrid><Feature title="設計" icon="home" tone="mint">説明</Feature></FeatureGrid>
{:else if name === 'featurePlain'}<Feature level={4} title="既定" />
{:else if name === 'featureGridDivided'}<FeatureGrid divided><Feature level={4} title="既定" /></FeatureGrid>
{:else if name === 'sectionHeaderEyebrow'}<SectionHeader eyebrow="Service" title="事業紹介" />
{:else if name === 'band'}<Band><p>本文</p></Band>
{:else if name === 'bandBleed'}<Band bleed><p>本文</p></Band>
{:else if name === 'heroCover'}<Hero cover title="見出し" />
{:else if name === 'bandInk'}<Band tone="ink"><p>本文</p></Band>
{:else if name === 'split'}<Split><p>文</p><Media><span>図</span></Media></Split>
{:else if name === 'splitReverse'}<Split reverse><p>文</p><Media ratio="circle" decor><span>図</span></Media></Split>
{:else if name === 'form'}<Form action="/send" method="post"><FormRow><p>姓</p><p>名</p></FormRow><FormActions><Button type="submit">送信</Button></FormActions></Form>
{:else if name === 'prose'}<Prose size="lg"><p>本文</p></Prose>
{:else if name === 'toc'}<Toc label="目次" title="Contents" items={tocItems} />
{:else if name === 'tocCollapsible'}<Toc label="目次" items={tocItems} collapsible />
{:else if name === 'toolbar'}<Toolbar label="書式"><Button variant="ghost" aria-pressed="true">太字</Button><ToolbarSeparator /><Button variant="ghost">リンク</Button></Toolbar>
{:else if name === 'timeline'}<Timeline><TimelineItem tone="mint" time="2026.12.19" datetime="2026-12-19" title="0.6.0 を公開">部品を足した</TimelineItem><TimelineItem tone="muted" title="次の版" /></Timeline>
{:else if name === 'buttonNote'}<Button size="xl" variant="tint" note="50 分">座り始める</Button>
{:else if name === 'alertText'}<Alert variant="warning">接続が切れています</Alert>
{:else if name === 'avatarInitial'}<Avatar name="noba" />
{:else if name === 'statNote'}<Stat icon="flame" value={42} unit="分" label="座っていた時間">先週より 8 分短い</Stat>
{:else if name === 'statInline'}<Stat inline value={7} label="連続日数">{#snippet iconSnippet()}🔥{/snippet}</Stat>
{:else if name === 'itemsCards'}<ItemList variant="cards"><Item title="首を回す" value="+10" onPress={() => {}} /><Item title="水を飲む" done disabled onPress={() => {}}>{#snippet media()}<Icon name="file" />{/snippet}</Item><Item title="歩く" done href="/walk" /></ItemList>
{:else if name === 'itemsRanked'}<ItemList ordered><Item title="開発部" value="82 点" current /><Item title="営業部" value="80 点" /></ItemList>
{:else if name === 'emptyIcon'}<Empty title="今日はお休みです">{#snippet iconSnippet()}🌙{/snippet}</Empty>
{:else if name === 'sidebarFixed'}<Sidebar fixed><SidebarSection><SidebarLink href="/">{#snippet iconSnippet()}🌙{/snippet}今日</SidebarLink></SidebarSection></Sidebar>
{:else if name === 'menuLabel'}<Menu label="アカウント" showLabel><MenuItem href="/settings" icon="gear">設定</MenuItem></Menu>
{:else if name === 'dialogClosable'}<Dialog id="nv-d" title="記録する" closable>本文</Dialog>
{:else if name === 'dialogFull'}<Dialog id="nv-d" title="記録する" full busy glass={false}>本文{#snippet actions()}<Button>保存</Button>{/snippet}</Dialog>
{:else if name === 'toastTitled'}<Toast variant="danger" title="保存できませんでした">もう一度お試しください</Toast>
{:else if name === 'toastGroup'}<ToastGroup placement="top"><Toast variant="success">保存しました</Toast></ToastGroup>
{:else if name === 'progressTone'}<Progress value={80} label="残り時間（少ない）" tone="warning" size="lg" />
{:else if name === 'heatmap'}<Heatmap label="12 月" columns={['月', '火']} items={heatmapItems} />
{:else if name === 'barChart'}<BarChart label="歩数" items={barItems} />
{:else if name === 'gauge'}<Gauge label="座っている時間" value={45} max={50} text="45:00" note="/ 50:00" tone="warning" />
{:else if name === 'choiceIcon'}<Choice title="在宅" name="place" value="home" icon="home" />
{:else if name === 'tagInputBare'}<TagInput id="tags" aria-label="タグ" value={['design']} max={3} addOnBlur />
{/if}
