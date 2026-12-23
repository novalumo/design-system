import type { ReactElement } from 'react';
import { barItems, commandItems, heatmapItems, tocItems, treeItems, type CaseName } from '../../../test/parity/cases.ts';
import {
  Calendar,
  Empty,
  ToastGroup,
  Heatmap,
  BarChart,
  Gauge,
  Dialog,
  Icon,
  Item,
  ItemList,
  Sidebar,
  SidebarBrand,
  SidebarFooter,
  SidebarLink,
  SidebarSection,
  TagInput,
  Combobox,
  Segment,
  Segmented,
  NumberInput,
  OtpInput,
  PasswordInput,
  Menu,
  MenuItem,
  MenuSeparator,
  Popover,
  Accordion,
  Alert,
  Carousel,
  CarouselItem,
  IconNav,
  IconNavLink,
  Chip,
  ChipGroup,
  Divider,
  Fab,
  Progress,
  SearchField,
  Slider,
  Spinner,
  Tooltip,
  Avatar,
  Breadcrumb,
  Button,
  Card,
  CardMedia,
  CardText,
  CardTitle,
  Checkbox,
  Choice,
  Footer,
  FooterBrand,
  FooterNav,
  Input,
  LinkGroup,
  LinkGroupItem,
  ListItem,
  Timeline,
  Toolbar,
  ToolbarSeparator,
  Tree,
  Prose,
  Toc,
  PageHeader,
  SectionHeader,
  DescriptionList,
  Table,
  DescriptionItem,
  Hero,
  Cta,
  Slide,
  SlideColumns,
  SlideFooter,
  Feature,
  FeatureGrid,
  Band,
  Split,
  Media,
  Form,
  FormRow,
  FormActions,
  CommandPalette,
  TimelineItem,
  Navbar,
  NavbarActions,
  NavbarBrand,
  NavbarDropdown,
  NavbarLink,
  NavbarLinks,
  Notice,
  SocialLink,
  SocialLinks,
  LocaleProvider,
  Pagination,
  Ring,
  Select,
  Stat,
  Steps,
  Switch,
  Tabs,
  Tag,
  Toast,
} from '../src/index.ts';

/** Built the same way as test/parity/cases.ts */
export const fixtures: Record<CaseName, () => ReactElement> = {
  button: () => <Button>送る</Button>,
  buttonLink: () => (
    <Button href="/next" variant="tint" arrow>
      次へ
    </Button>
  ),
  tag: () => <Tag tone="mint">公開中</Tag>,
  tagLink: () => <Tag href="/tags/astro">Astro</Tag>,
  tagIcon: () => (
    <Tag tone="success" icon="check">
      完了
    </Tag>
  ),
  tagIconNode: () => (
    <Tag href="/tags/hot" iconNode={'🔥'}>
      人気
    </Tag>
  ),
  card: () => (
    <Card tone="sky" arrow>
      <CardTitle href="/a">見出し</CardTitle>
      <CardText>本文</CardText>
    </Card>
  ),
  cardPlain: () => (
    <Card tone="plain">
      <CardMedia>画像</CardMedia>
      <CardTitle href="/a">見出し</CardTitle>
    </Card>
  ),
  alert: () => (
    <Alert variant="success" title="保存しました">
      内容
    </Alert>
  ),
  input: () => <Input id="email" label="メール" hint="仕事用" error="形式が違います" required />,
  select: () => <Select id="region" label="地域" options={[{ value: 'jp', label: '日本' }]} />,
  checkbox: () => <Checkbox label="同意する" name="agree" />,
  choice: () => <Choice title="月額" description="毎月払う" name="plan" value="monthly" />,
  switch: () => <Switch aria-label="通知" checked />,
  tabs: () => (
    <Tabs
      label="期間"
      items={[
        { value: 'm', label: '月' },
        { value: 'y', label: '年' },
      ]}
      value="y"
    />
  ),
  navbar: () => (
    <Navbar>
      <NavbarLinks>
        <NavbarLink href="/" current>
          ホーム
        </NavbarLink>
      </NavbarLinks>
    </Navbar>
  ),
  navbarBar: () => (
    <Navbar variant="bar" center label="サイト">
      <NavbarBrand href="/">Novalumo</NavbarBrand>
      <NavbarLinks>
        <NavbarLink href="/a">A</NavbarLink>
      </NavbarLinks>
      <NavbarActions>
        <Button>B</Button>
      </NavbarActions>
    </Navbar>
  ),
  navbarDropdown: () => (
    <NavbarDropdown label="製品" mega>
      <LinkGroup title="アプリ">
        <LinkGroupItem href="/x" description="説明">
          X
        </LinkGroupItem>
      </LinkGroup>
    </NavbarDropdown>
  ),
  social: () => (
    <SocialLinks>
      <SocialLink network="github" href="https://github.com/novalumo" />
    </SocialLinks>
  ),
  navbarCorporate: () => (
    <Navbar variant="corporate">
      <NavbarLinks>
        <NavbarLink href="/" current>
          ホーム
        </NavbarLink>
      </NavbarLinks>
    </Navbar>
  ),
  footerCorporate: () => (
    <Footer variant="corporate">
      <FooterBrand>ロゴ</FooterBrand>
    </Footer>
  ),
  footer: () => (
    <Footer tone="ink" bottom={<p>© Novalumo</p>}>
      <FooterBrand>ロゴ</FooterBrand>
      <FooterNav>
        <LinkGroup title="会社">
          <LinkGroupItem href="/about">概要</LinkGroupItem>
        </LinkGroup>
      </FooterNav>
    </Footer>
  ),
  breadcrumb: () => <Breadcrumb items={[{ label: 'ホーム', href: '/' }, { label: 'お知らせ' }]} />,
  pagination: () => <Pagination current={6} total={12} href={(p) => `/p/${p}`} />,
  paginationPrevNext: () => <Pagination current={1} total={2} href={(p) => `/p/${p}`} prevNext />,
  paginationJa: () => (
    <LocaleProvider locale="ja">
      <Pagination current={1} total={2} href={(p) => `/p/${p}`} prevNext />
    </LocaleProvider>
  ),
  steps: () => <Steps current={2} items={[{ title: '入力', description: '内容を書く' }, { title: '確認' }, { title: '完了' }]} />,
  listItem: () => <ListItem href="/n/1" title="お知らせ" meta="2026.12.18" />,
  notice: () => (
    <Notice href="/info" tone="warning">
      年末年始の休業
    </Notice>
  ),
  avatar: () => (
    <Avatar tone="peach" size={40} name="ノバ">
      ノ
    </Avatar>
  ),
  ring: () => <Ring value={72} />,
  stat: () => <Stat value={98} unit="%" label="満足度" />,
  accordion: () => <Accordion summary="質問">答え</Accordion>,
  toast: () => <Toast>コピーしました</Toast>,
  chips: () => (
    <ChipGroup label="絞り込み">
      <Chip selected>Astro</Chip>
      <Chip>Vue</Chip>
    </ChipGroup>
  ),
  progress: () => <Progress value={40} label="アップロード" />,
  progressIndeterminate: () => <Progress label="読み込み中" />,
  spinner: () => <Spinner />,
  slider: () => <Slider aria-label="音量" defaultValue={30} />,
  tooltip: () => (
    <Tooltip id="tip" text="コピー">
      <button type="button" aria-describedby="tip">
        C
      </button>
    </Tooltip>
  ),
  divider: () => <Divider label="または" />,
  fab: () => <Fab label="新規作成" extended />,
  search: () => <SearchField label="記事を検索" name="q" />,
  iconNav: () => (
    <IconNav label="アプリ">
      <IconNavLink href="/" icon="home" current>
        ホーム
      </IconNavLink>
    </IconNav>
  ),
  carousel: () => (
    <Carousel label="特集" per={2}>
      <CarouselItem>A</CarouselItem>
    </Carousel>
  ),
  popover: () => <Popover id="help">内容</Popover>,
  menuPopover: () => (
    <Menu label="記事の操作" id="m" popover="auto">
      <MenuItem>編集する</MenuItem>
      <MenuSeparator />
    </Menu>
  ),
  password: () => <PasswordInput label="パスワード" id="pw" autoComplete="current-password" />,
  number: () => <NumberInput label="数量" id="qty" min={1} max={9} />,
  otp: () => <OtpInput label="確認コード" id="code" length={6} />,
  segmented: () => (
    <Segmented label="表示">
      <Segment label="一覧" name="view" value="list" />
    </Segmented>
  ),
  combobox: () => (
    <Combobox
      label="都市"
      id="city"
      options={[
        { value: 'tokyo', label: '東京' },
        { value: 'osaka', label: '大阪', disabled: true },
      ]}
    />
  ),
  items: () => (
    <ItemList>
      <Item
        title="デザイントークン"
        href="/b/1"
        meta="example.com"
        media={<Icon name="file" />}
        actions={
          <Button variant="ghost" iconOnly aria-label="お気に入り" aria-pressed="true">
            <Icon name="heart" />
          </Button>
        }
      >
        <span>design</span>
      </Item>
      <Item title="短い題名" />
    </ItemList>
  ),
  empty: () => (
    <Empty icon="bookmark" title="ブックマークはまだありません">
      右下の＋から追加できます
    </Empty>
  ),
  emptyPlain: () => <Empty title="一致するものはありません" />,
  tagInput: () => (
    <TagInput label="タグ" id="tags" name="tags" value={['design']} suggestions={['design', 'react']} placeholder="タグを入力して改行" />
  ),
  sidebar: () => (
    <Sidebar>
      <SidebarBrand href="/">Keeploft</SidebarBrand>
      <SidebarSection label="ライブラリ">
        <SidebarLink href="/" icon="bookmark" current>
          すべて
        </SidebarLink>
        <SidebarLink href="/notes">ノート</SidebarLink>
      </SidebarSection>
      <SidebarSection>
        <SidebarLink href="/import">インポート</SidebarLink>
      </SidebarSection>
      <SidebarFooter>山田</SidebarFooter>
    </Sidebar>
  ),
  menuChoice: () => (
    <Menu label="並べ替え">
      <MenuItem checked>新しい順</MenuItem>
      <MenuItem checked={false}>タイトル順</MenuItem>
      <MenuItem icon="logout">サインアウト</MenuItem>
    </Menu>
  ),
  cardNote: () => <Card tone="yellow">メモ</Card>,
  calendar: () => <Calendar id="cal" value="2026-12-19" today="2026-12-19" min="2026-12-03" />,
  commandPalette: () => <CommandPalette id="cmd" items={commandItems} placeholder="何をしますか" hotkey="k" />,
  tree: () => <Tree label="ファイル" items={treeItems} value="src/tree.ts" />,
  pageHeader: () => <PageHeader eyebrow="会社情報" title="Company" lead="説明" />,
  sectionHeader: () => (
    <SectionHeader title="新着" lead="説明">
      <Button href="/all" variant="tint" arrow>
        すべて
      </Button>
    </SectionHeader>
  ),
  sectionHeaderPlain: () => <SectionHeader level={3} title="小見出し" />,
  descriptionList: () => (
    <DescriptionList>
      <DescriptionItem term="資本金">100 万円</DescriptionItem>
      <DescriptionItem term="設立">2024年</DescriptionItem>
    </DescriptionList>
  ),
  table: () => (
    <Table label="請求書">
      <thead>
        <tr>
          <th>請求日</th>
          <th className="nv-table__num">金額</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>2026-12-01</td>
          <td className="nv-table__num">11,000 円</td>
        </tr>
      </tbody>
    </Table>
  ),
  hero: () => (
    <Hero eyebrow="Novalumo" title="技術で、よろこびを" lead="説明" decor>
      <Button href="/contact">相談する</Button>
    </Hero>
  ),
  heroCenter: () => <Hero align="center" title="見出し" />,
  cta: () => (
    <Cta title="ご相談ください" lead="説明">
      <Button href="/contact">お問い合わせ</Button>
    </Cta>
  ),
  ctaTone: () => <Cta level={3} tone="sky" title="小さな帯" />,
  slide: () => (
    <Slide eyebrow="第 2 章" title="設計" lead="説明">
      <p>本文</p>
    </Slide>
  ),
  slideCover: () => <Slide layout="cover" tone="brand" decor title="技術で、よろこびを" />,
  slideSection: () => <Slide layout="section" tone="sky" level={3} title="はじめに" />,
  slideBare: () => (
    <Slide tone="muted">
      <p>本文</p>
    </Slide>
  ),
  slideColumns: () => (
    <SlideColumns ratio="2:1">
      <div>左</div>
      <div>右</div>
    </SlideColumns>
  ),
  slideFooter: () => <SlideFooter label="Novalumo" page={3} total={12} />,
  slideFooterPage: () => <SlideFooter page={4} />,
  feature: () => (
    <FeatureGrid>
      <Feature title="設計" icon="home" tone="mint">
        説明
      </Feature>
    </FeatureGrid>
  ),
  featurePlain: () => <Feature level={4} title="既定" />,
  featureGridDivided: () => (
    <FeatureGrid divided>
      <Feature level={4} title="既定" />
    </FeatureGrid>
  ),
  sectionHeaderEyebrow: () => <SectionHeader eyebrow="Service" title="事業紹介" />,
  bandBleed: () => (
    <Band bleed>
      <p>本文</p>
    </Band>
  ),
  heroCover: () => <Hero cover title="見出し" />,
  band: () => (
    <Band>
      <p>本文</p>
    </Band>
  ),
  bandInk: () => (
    <Band tone="ink">
      <p>本文</p>
    </Band>
  ),
  split: () => (
    <Split>
      <p>文</p>
      <Media>
        <span>図</span>
      </Media>
    </Split>
  ),
  splitReverse: () => (
    <Split reverse>
      <p>文</p>
      <Media ratio="circle" decor>
        <span>図</span>
      </Media>
    </Split>
  ),
  form: () => (
    <Form action="/send" method="post">
      <FormRow>
        <p>姓</p>
        <p>名</p>
      </FormRow>
      <FormActions>
        <Button type="submit">送信</Button>
      </FormActions>
    </Form>
  ),
  prose: () => (
    <Prose size="lg">
      <p>本文</p>
    </Prose>
  ),
  toc: () => <Toc label="目次" title="Contents" items={tocItems} />,
  tocCollapsible: () => <Toc label="目次" items={tocItems} collapsible />,
  toolbar: () => (
    <Toolbar label="書式">
      <Button variant="ghost" aria-pressed="true">
        太字
      </Button>
      <ToolbarSeparator />
      <Button variant="ghost">リンク</Button>
    </Toolbar>
  ),
  timeline: () => (
    <Timeline>
      <TimelineItem tone="mint" time="2026.12.19" dateTime="2026-12-19" title="0.6.0 を公開">
        部品を足した
      </TimelineItem>
      <TimelineItem tone="muted" title="次の版" />
    </Timeline>
  ),
  buttonNote: () => (
    <Button size="xl" variant="tint" note="50 分">
      座り始める
    </Button>
  ),
  alertText: () => <Alert variant="warning">接続が切れています</Alert>,
  avatarInitial: () => <Avatar name="noba" />,
  statNote: () => (
    <Stat icon="flame" value={42} unit="分" label="座っていた時間">
      先週より 8 分短い
    </Stat>
  ),
  statInline: () => <Stat inline iconNode={'🔥'} value={7} label="連続日数" />,
  itemsCards: () => (
    <ItemList variant="cards">
      <Item title="首を回す" value="+10" onPress={() => {}} />
      <Item title="水を飲む" done media={<Icon name="file" />} disabled onPress={() => {}} />
      <Item title="歩く" done href="/walk" />
    </ItemList>
  ),
  itemsRanked: () => (
    <ItemList ordered>
      <Item title="開発部" value="82 点" current />
      <Item title="営業部" value="80 点" />
    </ItemList>
  ),
  emptyIcon: () => <Empty title="今日はお休みです" iconNode={'🌙'} />,
  sidebarFixed: () => (
    <Sidebar fixed>
      <SidebarSection>
        <SidebarLink href="/" iconNode={'🌙'}>
          今日
        </SidebarLink>
      </SidebarSection>
    </Sidebar>
  ),
  menuLabel: () => (
    <Menu label="アカウント" showLabel>
      <MenuItem href="/settings" icon="gear">
        設定
      </MenuItem>
    </Menu>
  ),
  dialogClosable: () => (
    <Dialog open={false} onClose={() => {}} id="nv-d" title="記録する" closable>
      本文
    </Dialog>
  ),
  dialogFull: () => (
    <Dialog open={false} onClose={() => {}} id="nv-d" title="記録する" full busy glass={false} actions={<Button>保存</Button>}>
      本文
    </Dialog>
  ),
  toastTitled: () => (
    <Toast variant="danger" title="保存できませんでした">
      もう一度お試しください
    </Toast>
  ),
  toastGroup: () => (
    <ToastGroup placement="top">
      <Toast variant="success">保存しました</Toast>
    </ToastGroup>
  ),
  progressTone: () => <Progress value={80} label="残り時間（少ない）" tone="warning" size="lg" />,
  heatmap: () => <Heatmap label="12 月" columns={['月', '火']} items={heatmapItems} />,
  barChart: () => <BarChart label="歩数" items={barItems} />,
  gauge: () => <Gauge label="座っている時間" value={45} max={50} text="45:00" note="/ 50:00" tone="warning" />,
  choiceIcon: () => <Choice title="在宅" name="place" value="home" icon="home" />,
  tagInputBare: () => <TagInput id="tags" aria-label="タグ" value={['design']} max={3} addOnBlur />,
};
