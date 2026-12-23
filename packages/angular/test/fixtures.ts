import { Component, InjectionToken, inject } from '@angular/core';
import { barItems, commandItems, heatmapItems, tocItems, treeItems, type CaseName } from '../../../test/parity/cases.ts';
import { NV_COMPONENTS } from '../src/index.ts';

export const CASE = new InjectionToken<CaseName>('case');

/**
 * Built the same way as test/parity/cases.ts. Inputs are passed as [x]="…" (written statically, Angular also keeps them as attributes).
 * HTML attributes (href, name, aria-* and so on) are written as is
 */
@Component({
  selector: 'test-root',
  imports: [NV_COMPONENTS],
  template: `
    @switch (name) {
      @case ('button') {
        <button nvButton>送る</button>
      }
      @case ('buttonLink') {
        <a nvButton href="/next" [variant]="'tint'" [arrow]="true">次へ</a>
      }
      @case ('tag') {
        <span nvTag [tone]="'mint'">公開中</span>
      }
      @case ('tagLink') {
        <a nvTag href="/tags/astro">Astro</a>
      }
      @case ('tagIcon') {
        <span nvTag [tone]="'success'" [icon]="'check'">完了</span>
      }
      @case ('tagIconNode') {
        <a nvTag href="/tags/hot"><span nvTagIcon>🔥</span>人気</a>
      }
      @case ('card') {
        <article nvCard [tone]="'sky'" [arrow]="true">
          <h3 nvCardTitle [href]="'/a'">見出し</h3>
          <p nvCardText>本文</p>
        </article>
      }
      @case ('cardPlain') {
        <article nvCard [tone]="'plain'">
          <div nvCardMedia>画像</div>
          <h3 nvCardTitle [href]="'/a'">見出し</h3>
        </article>
      }
      @case ('alert') {
        <div nvAlert [variant]="'success'" [heading]="'保存しました'">内容</div>
      }
      @case ('input') {
        <div nvField [label]="'メール'" [hint]="'仕事用'" [error]="'形式が違います'"><input nvInput id="email" required /></div>
      }
      @case ('select') {
        <div nvField [label]="'地域'">
          <select nvInput id="region">
            <option value="jp">日本</option>
          </select>
        </div>
      }
      @case ('checkbox') {
        <label nvCheck><input type="checkbox" name="agree" />同意する</label>
      }
      @case ('choice') {
        <label nvChoice [heading]="'月額'" [description]="'毎月払う'"><input type="radio" name="plan" value="monthly" /></label>
      }
      @case ('switch') {
        <button nvSwitch aria-label="通知" [checked]="true"></button>
      }
      @case ('tabs') {
        <div
          nvTabs
          [label]="'期間'"
          [items]="[
            { value: 'm', label: '月' },
            { value: 'y', label: '年' },
          ]"
          [value]="'y'"
        ></div>
      }
      @case ('navbar') {
        <nav nvNavbar>
          <ul nvNavbarLinks>
            <li><a nvNavbarLink href="/" [current]="true">ホーム</a></li>
          </ul>
        </nav>
      }
      @case ('navbarBar') {
        <nav nvNavbar [variant]="'bar'" [center]="true" [label]="'サイト'">
          <a nvNavbarBrand href="/">Novalumo</a>
          <ul nvNavbarLinks>
            <li><a nvNavbarLink href="/a">A</a></li>
          </ul>
          <div nvNavbarActions><button nvButton>B</button></div>
        </nav>
      }
      @case ('navbarDropdown') {
        <li nvNavbarDropdown [label]="'製品'" [mega]="true">
          <div nvLinkGroup [heading]="'アプリ'">
            <li><a nvLinkGroupItem href="/x" [description]="'説明'">X</a></li>
          </div>
        </li>
      }
      @case ('social') {
        <ul nvSocialLinks>
          <li><a nvSocialLink [network]="'github'" href="https://github.com/novalumo"></a></li>
        </ul>
      }
      @case ('navbarCorporate') {
        <nav nvNavbar [variant]="'corporate'"><ul nvNavbarLinks><li><a nvNavbarLink href="/" [current]="true">ホーム</a></li></ul></nav>
      }
      @case ('footerCorporate') {
        <footer nvFooter [variant]="'corporate'"><div nvFooterBrand>ロゴ</div></footer>
      }
      @case ('footer') {
        <footer nvFooter [tone]="'ink'">
          <div nvFooterBrand>ロゴ</div>
          <nav nvFooterNav>
            <div nvLinkGroup [heading]="'会社'">
              <li><a nvLinkGroupItem href="/about">概要</a></li>
            </div>
          </nav>
          <div nvFooterBottom><p>© Novalumo</p></div>
        </footer>
      }
      @case ('breadcrumb') {
        <nav nvBreadcrumb [items]="[{ label: 'ホーム', href: '/' }, { label: 'お知らせ' }]"></nav>
      }
      @case ('pagination') {
        <nav nvPagination [current]="6" [total]="12" [href]="toHref"></nav>
      }
      @case ('paginationPrevNext') {
        <nav nvPagination [current]="1" [total]="2" [href]="toHref" [prevNext]="true"></nav>
      }
      @case ('paginationJa') {
        <nav nvPagination [current]="1" [total]="2" [href]="toHref" [prevNext]="true"></nav>
      }
      @case ('steps') {
        <ol nvSteps [current]="2" [items]="[{ title: '入力', description: '内容を書く' }, { title: '確認' }, { title: '完了' }]"></ol>
      }
      @case ('listItem') {
        <li><a nvListItem href="/n/1" [heading]="'お知らせ'" [meta]="'2026.12.18'"></a></li>
      }
      @case ('notice') {
        <a nvNotice href="/info" [tone]="'warning'">年末年始の休業</a>
      }
      @case ('avatar') {
        <span nvAvatar [tone]="'peach'" [size]="40" [avatarName]="'ノバ'">ノ</span>
      }
      @case ('ring') {
        <span nvRing [value]="72"></span>
      }
      @case ('stat') {
        <div nvStat [value]="98" [unit]="'%'" [label]="'満足度'"></div>
      }
      @case ('accordion') {
        <details nvAccordion [summary]="'質問'">答え</details>
      }
      @case ('toast') {
        <div nvToast>コピーしました</div>
      }
      @case ('chips') {
        <div nvChipGroup [label]="'絞り込み'"><button nvChip [selected]="true">Astro</button><button nvChip>Vue</button></div>
      }
      @case ('progress') {
        <div nvProgress [value]="40" [label]="'アップロード'"></div>
      }
      @case ('progressIndeterminate') {
        <div nvProgress [label]="'読み込み中'"></div>
      }
      @case ('spinner') {
        <span nvSpinner></span>
      }
      @case ('slider') {
        <input type="range" nvSlider min="0" max="100" value="30" aria-label="音量" />
      }
      @case ('tooltip') {
        <span nvTooltip [tipId]="'tip'" [text]="'コピー'"><button type="button" aria-describedby="tip">C</button></span>
      }
      @case ('divider') {
        <div nvDivider>または</div>
      }
      @case ('fab') {
        <button nvFab [label]="'新規作成'" [extended]="true"></button>
      }
      @case ('search') {
        <div nvSearch><input type="search" nvInput aria-label="記事を検索" name="q" /></div>
      }
      @case ('iconNav') {
        <nav nvIconNav [label]="'アプリ'">
          <li><a nvIconNavLink href="/" [icon]="'home'" [current]="true">ホーム</a></li>
        </nav>
      }
      @case ('password') {
        <div nvField [label]="'パスワード'"><div nvPassword><input nvInput [id]="'pw'" type="password" autocomplete="current-password" /></div></div>
      }
      @case ('number') {
        <div nvField [label]="'数量'"><div nvNumber><input nvInput [id]="'qty'" type="number" min="1" max="9" /></div></div>
      }
      @case ('otp') {
        <div nvField [label]="'確認コード'"><input nvInput nvOtp="6" [id]="'code'" /></div>
      }
      @case ('segmented') {
        <div nvSegmented [label]="'表示'"><label nvSegment><input type="radio" name="view" value="list" />一覧</label></div>
      }
      @case ('combobox') {
        <div nvField [label]="'都市'"><div nvCombobox [options]="cities"><input nvInput [id]="'city'" /></div></div>
      }
      @case ('items') {
        <ul nvItemList>
          <li nvItem [heading]="'デザイントークン'" [link]="'/b/1'" [meta]="'example.com'">
            <span nvItemMedia><svg nvIcon="file"></svg></span><span>design</span>
            <div nvItemActions><button nvButton [variant]="'ghost'" [iconOnly]="true" aria-label="お気に入り" aria-pressed="true"><svg nvIcon="heart"></svg></button></div>
          </li>
          <li nvItem [heading]="'短い題名'"></li>
        </ul>
      }
      @case ('empty') { <div nvEmpty [icon]="'bookmark'" [heading]="'ブックマークはまだありません'">右下の＋から追加できます</div> }
      @case ('emptyPlain') { <div nvEmpty [heading]="'一致するものはありません'"></div> }
      @case ('tagInput') {
        <div nvField [label]="'タグ'"><div nvTagInput [inputName]="'tags'" [value]="['design']" [suggestions]="['design', 'react']"><input nvInput [id]="'tags'" placeholder="タグを入力して改行" /></div></div>
      }
      @case ('sidebar') {
        <nav nvSidebar>
          <a nvSidebarBrand href="/">Keeploft</a>
          <div nvSidebarSection [label]="'ライブラリ'"><li><a nvSidebarLink href="/" [icon]="'bookmark'" [current]="true">すべて</a></li><li><a nvSidebarLink href="/notes">ノート</a></li></div>
          <div nvSidebarSection><li><a nvSidebarLink href="/import">インポート</a></li></div>
          <div nvSidebarFooter>山田</div>
        </nav>
      }
      @case ('menuChoice') {
        <div nvMenu [label]="'並べ替え'"><button nvMenuItem [checked]="true">新しい順</button><button nvMenuItem [checked]="false">タイトル順</button><button nvMenuItem><svg nvIcon="logout"></svg>サインアウト</button></div>
      }
      @case ('cardNote') { <article nvCard [tone]="'yellow'">メモ</article> }
      @case ('calendar') {
        <div nvCalendar id="cal" [value]="'2026-12-19'" [today]="'2026-12-19'" [min]="'2026-12-03'"></div>
      }
      @case ('commandPalette') {
        <dialog nvCommandPalette id="cmd" [items]="commandItems" [placeholder]="'何をしますか'" [hotkey]="'k'"></dialog>
      }
      @case ('tree') {
        <div nvTree [label]="'ファイル'" [items]="treeItems" [value]="'src/tree.ts'"></div>
      }
      @case ('pageHeader') { <header nvPageHeader [eyebrow]="'会社情報'" [heading]="'Company'" [lead]="'説明'"></header> }
      @case ('sectionHeader') {
        <div nvSectionHeader [heading]="'新着'" [lead]="'説明'"><a nvButton href="/all" [variant]="'tint'" [arrow]="true">すべて</a></div>
      }
      @case ('sectionHeaderPlain') { <div nvSectionHeader [level]="3" [heading]="'小見出し'"></div> }
      @case ('descriptionList') {
        <dl nvDescriptionList><div nvDescriptionItem [term]="'資本金'">100 万円</div><div nvDescriptionItem [term]="'設立'">2024年</div></dl>
      }
      @case ('table') {
        <div nvTable [label]="'請求書'"><table><thead><tr><th>請求日</th><th class="nv-table__num">金額</th></tr></thead><tbody><tr><td>2026-12-01</td><td class="nv-table__num">11,000 円</td></tr></tbody></table></div>
      }
      @case ('hero') {
        <section nvHero [eyebrow]="'Novalumo'" [heading]="'技術で、よろこびを'" [lead]="'説明'" [decor]="true"><a nvButton href="/contact">相談する</a></section>
      }
      @case ('heroCenter') { <section nvHero [align]="'center'" [heading]="'見出し'"></section> }
      @case ('cta') {
        <section nvCta [heading]="'ご相談ください'" [lead]="'説明'"><a nvButton href="/contact">お問い合わせ</a></section>
      }
      @case ('ctaTone') { <section nvCta [level]="3" [tone]="'sky'" [heading]="'小さな帯'"></section> }
      @case ('slide') {
        <section nvSlide [eyebrow]="'第 2 章'" [heading]="'設計'" [lead]="'説明'"><p>本文</p></section>
      }
      @case ('slideCover') { <section nvSlide [layout]="'cover'" [tone]="'brand'" [decor]="true" [heading]="'技術で、よろこびを'"></section> }
      @case ('slideSection') { <section nvSlide [layout]="'section'" [tone]="'sky'" [level]="3" [heading]="'はじめに'"></section> }
      @case ('slideBare') { <section nvSlide [tone]="'muted'"><p>本文</p></section> }
      @case ('slideColumns') { <div nvSlideColumns [ratio]="'2:1'"><div>左</div><div>右</div></div> }
      @case ('slideFooter') { <footer nvSlideFooter [label]="'Novalumo'" [page]="3" [total]="12"></footer> }
      @case ('slideFooterPage') { <footer nvSlideFooter [page]="4"></footer> }
      @case ('feature') {
        <div nvFeatureGrid><div nvFeature [heading]="'設計'" [icon]="'home'" [tone]="'mint'">説明</div></div>
      }
      @case ('featurePlain') { <div nvFeature [level]="4" [heading]="'既定'"></div> }
      @case ('featureGridDivided') { <div nvFeatureGrid [divided]="true"><div nvFeature [level]="4" [heading]="'既定'"></div></div> }
      @case ('sectionHeaderEyebrow') { <div nvSectionHeader [eyebrow]="'Service'" [heading]="'事業紹介'"></div> }
      @case ('band') { <section nvBand><p>本文</p></section> }
      @case ('bandBleed') { <section nvBand [bleed]="true"><p>本文</p></section> }
      @case ('heroCover') { <section nvHero [cover]="true" [heading]="'見出し'"></section> }
      @case ('bandInk') { <section nvBand [tone]="'ink'"><p>本文</p></section> }
      @case ('split') { <div nvSplit><p>文</p><div nvMedia><span>図</span></div></div> }
      @case ('splitReverse') { <div nvSplit [reverse]="true"><p>文</p><div nvMedia [ratio]="'circle'" [decor]="true"><span>図</span></div></div> }
      @case ('form') {
        <form nvForm action="/send" method="post"><div nvFormRow><p>姓</p><p>名</p></div><div nvFormActions><button nvButton type="submit">送信</button></div></form>
      }
      @case ('prose') { <div nvProse [size]="'lg'"><p>本文</p></div> }
      @case ('toc') { <nav nvToc [label]="'目次'" [heading]="'Contents'" [items]="tocItems"></nav> }
      @case ('tocCollapsible') { <nav nvToc [label]="'目次'" [items]="tocItems" [collapsible]="true"></nav> }
      @case ('toolbar') {
        <div nvToolbar [label]="'書式'"><button nvButton [variant]="'ghost'" aria-pressed="true">太字</button><div nvToolbarSeparator></div><button nvButton [variant]="'ghost'">リンク</button></div>
      }
      @case ('timeline') {
        <ol nvTimeline><li nvTimelineItem [tone]="'mint'" [time]="'2026.12.19'" [datetime]="'2026-12-19'" [heading]="'0.6.0 を公開'">部品を足した</li><li nvTimelineItem [tone]="'muted'" [heading]="'次の版'"></li></ol>
      }
      @case ('popover') { <div nvPopover id="help">内容</div> }
      @case ('menuPopover') {
        <div nvMenu [label]="'記事の操作'" id="m" popover="auto"><button nvMenuItem>編集する</button><div nvMenuSeparator></div></div>
      }
      @case ('carousel') {
        <section nvCarousel [label]="'特集'" [per]="2"><div nvCarouselItem>A</div></section>
      }
      @case ('buttonNote') {
        <button nvButton [size]="'xl'" [variant]="'tint'" [note]="'50 分'">座り始める</button>
      }
      @case ('alertText') {
        <div nvAlert [variant]="'warning'">接続が切れています</div>
      }
      @case ('avatarInitial') {
        <span nvAvatar [avatarName]="'noba'"></span>
      }
      @case ('statNote') {
        <div nvStat [icon]="'flame'" [value]="42" [unit]="'分'" [label]="'座っていた時間'"><span nvStatNote>先週より 8 分短い</span></div>
      }
      @case ('statInline') {
        <div nvStat [inline]="true" [value]="7" [label]="'連続日数'"><span nvStatIcon>🔥</span></div>
      }
      @case ('itemsCards') {
        <ul nvItemList [variant]="'cards'"><li nvItem [heading]="'首を回す'" [value]="'+10'" [pressable]="true"></li><li nvItem [heading]="'水を飲む'" [done]="true" [disabled]="true" [pressable]="true"><span nvItemMedia><svg nvIcon="file"></svg></span></li><li nvItem [heading]="'歩く'" [done]="true" [link]="'/walk'"></li></ul>
      }
      @case ('itemsRanked') {
        <ol nvItemList><li nvItem [heading]="'開発部'" [value]="'82 点'" [current]="true"></li><li nvItem [heading]="'営業部'" [value]="'80 点'"></li></ol>
      }
      @case ('emptyIcon') {
        <div nvEmpty [heading]="'今日はお休みです'"><span nvEmptyIcon>🌙</span></div>
      }
      @case ('sidebarFixed') {
        <nav nvSidebar [fixed]="true"><div nvSidebarSection><li><a nvSidebarLink href="/">🌙今日</a></li></div></nav>
      }
      @case ('menuLabel') {
        <div nvMenu [label]="'アカウント'" [showLabel]="true"><a nvMenuItem href="/settings"><svg nvIcon="gear"></svg>設定</a></div>
      }
      @case ('dialogClosable') {
        <dialog nvDialog id="nv-d" [heading]="'記録する'" [closable]="true">本文</dialog>
      }
      @case ('dialogFull') {
        <dialog nvDialog id="nv-d" [heading]="'記録する'" [full]="true" [busy]="true" [glass]="false">本文<div nvDialogActions><button nvButton>保存</button></div></dialog>
      }
      @case ('toastTitled') {
        <div nvToast [variant]="'danger'" [heading]="'保存できませんでした'">もう一度お試しください</div>
      }
      @case ('toastGroup') {
        <div nvToastGroup [placement]="'top'"><div nvToast [variant]="'success'">保存しました</div></div>
      }
      @case ('progressTone') {
        <div nvProgress [value]="80" [label]="'残り時間（少ない）'" [tone]="'warning'" [size]="'lg'"></div>
      }
      @case ('heatmap') {
        <div nvHeatmap [label]="'12 月'" [columns]="['月', '火']" [items]="heatmapItems"></div>
      }
      @case ('barChart') {
        <ul nvBarChart [label]="'歩数'" [items]="barItems"></ul>
      }
      @case ('gauge') {
        <div nvGauge [label]="'座っている時間'" [value]="45" [max]="50" [text]="'45:00'" [note]="'/ 50:00'" [tone]="'warning'"></div>
      }
      @case ('choiceIcon') {
        <label nvChoice [heading]="'在宅'" [icon]="'home'"><input type="radio" name="place" value="home" /></label>
      }
      @case ('tagInputBare') {
        <div nvField><div nvTagInput [value]="['design']" [max]="3" [addOnBlur]="true"><input nvInput id="tags" aria-label="タグ" /></div></div>
      }
    }
  `,
})
export class Fixture {
  protected readonly name = inject(CASE);
  protected readonly cities = [
    { value: 'tokyo', label: '東京' },
    { value: 'osaka', label: '大阪', disabled: true },
  ];
  protected readonly toHref = (p: number) => `/p/${p}`;
  protected readonly treeItems = treeItems;
  protected readonly tocItems = tocItems;
  protected readonly commandItems = commandItems;
  protected readonly heatmapItems = heatmapItems;
  protected readonly barItems = barItems;
}
