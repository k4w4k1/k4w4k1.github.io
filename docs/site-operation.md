# k4w4k1 base 運用マニュアル

## 1. このドキュメントの目的

このドキュメントは、個人サイト `k4w4k1 base` を運用・更新するためのメモである。

久しぶりにサイトを触るときでも、

* どのファイルを編集すればよいか
* 記事をどこに保存すればよいか
* category や tags をどう使うか
* ローカルでどう確認するか
* Gitでどう管理するか
* よくあるエラーをどう確認するか

を思い出せるように記録しておく。

---

## 2. サイトの概要

`k4w4k1 base` は、ゲーム、ガジェット、PC環境、開発メモをゆるく記録する個人サイト。

研究や開発を前面に出しすぎるのではなく、趣味や日々の記録を中心に、必要に応じてGitHubへ誘導する。

### サイトの基本情報

| 項目      | 内容                                   |
| ------- | ------------------------------------ |
| サイト名    | k4w4k1 base                          |
| サブタイトル  | games, gadgets, setup, and dev notes |
| リポジトリ   | k4w4k1.github.io                     |
| 公開予定URL | https://k4w4k1.github.io/            |
| 使用技術    | Astro / Tailwind CSS / Markdown      |
| 公開先     | GitHub Pages                         |
| 主な編集環境  | MacBook / VS Code                    |

---

## 3. サイトの役割分担

このサイトでは、固定ページとBlog記事で役割を分ける。

### 基本方針

| 種類     | 役割          |
| ------ | ----------- |
| 固定ページ  | 棚・入口・概要     |
| Blog記事 | 詳細な本文・感想・記録 |

固定ページには長文を書きすぎない。
詳しい内容はBlog記事として書き、固定ページからリンクする。

---

## 4. 各ページの役割

| ページ     | ファイル                             | 役割                           |
| ------- | -------------------------------- | ---------------------------- |
| Home    | `src/pages/index.astro`          | サイト全体の入口                     |
| Games   | `src/pages/games.astro`          | ゲーム棚、game記事への入口              |
| Reviews | `src/pages/reviews.astro`        | 買ったもの・使っているものの棚、review記事への入口 |
| Setup   | `src/pages/setup.astro`          | PC・デスク・開発環境の紹介               |
| Works   | `src/pages/works.astro`          | 作ったもの・研究/開発メモへの入口            |
| About   | `src/pages/about.astro`          | サイトと自分について                   |
| Links   | `src/pages/links.astro`          | GitHubなど外部リンク                |
| Blog一覧  | `src/pages/blog/index.astro`     | すべての記事一覧                     |
| Blog詳細  | `src/pages/blog/[...slug].astro` | 個別記事ページ                      |

---

## 5. ディレクトリ構成

主な構成は以下。

```text
k4w4k1.github.io/
├─ public/
├─ src/
│  ├─ components/
│  │  ├─ Header.astro
│  │  └─ Footer.astro
│  ├─ layouts/
│  │  └─ BaseLayout.astro
│  ├─ pages/
│  │  ├─ index.astro
│  │  ├─ about.astro
│  │  ├─ games.astro
│  │  ├─ reviews.astro
│  │  ├─ setup.astro
│  │  ├─ works.astro
│  │  ├─ links.astro
│  │  └─ blog/
│  │     ├─ index.astro
│  │     └─ [...slug].astro
│  ├─ content/
│  │  └─ blog/
│  │     └─ 記事Markdown
│  ├─ content.config.ts
│  └─ styles/
│     └─ global.css
├─ templates/
│  ├─ blog-template.md
│  ├─ game-template.md
│  ├─ review-template.md
│  ├─ tech-template.md
│  └─ works-template.md
├─ docs/
│  └─ site-operation.md
├─ astro.config.mjs
├─ package.json
└─ tsconfig.json
```

---

## 6. Blog記事の保存場所

Blog記事は必ず以下に保存する。

```text
src/content/blog/
```

例：

```text
src/content/blog/build-site-with-ai.md
src/content/blog/rx-9070-xt-upgrade.md
src/content/blog/monster-hunter-return.md
```

以下の場所に保存しても、Blog記事として読み込まれない。

```text
src/pages/blog/
src/content/
templates/
docs/
```

過去に「記事が反映されない」原因になったため、保存場所は必ず確認する。

---

## 7. 記事のfrontmatter

各Markdown記事の先頭には、必ずfrontmatterを書く。

```md
---
title: "記事タイトル"
description: "記事の説明"
date: 2026-06-10
category: "diary"
tags: ["tag"]
draft: false
---
```

### frontmatterの項目

| 項目          | 必須 | 説明                |
| ----------- | -- | ----------------- |
| title       | 必須 | 記事タイトル            |
| description | 必須 | 記事一覧や詳細ページに表示する説明 |
| date        | 必須 | 記事の日付             |
| category    | 必須 | 記事カテゴリ            |
| tags        | 任意 | 補足キーワード           |
| draft       | 任意 | 下書きかどうか           |

---

## 8. categoryの使い方

現在の実装では、1記事につきcategoryは1つ。

```md
category: "game"
```

複数カテゴリは使わない。

```md
categories: ["game", "review"]
```

これは今の実装では使わない。

### category一覧

| category | 表示される場所        | 用途            |
| -------- | -------------- | ------------- |
| diary    | Blogのみ         | 雑記・日記         |
| game     | Blog / Games   | ゲーム感想・プレイログ   |
| review   | Blog / Reviews | 買ったもの・使っているもの |
| tech     | Blog           | Web制作・技術メモ    |
| works    | Blog / Works   | 開発・研究メモ       |

### categoryの考え方

`category` は、その記事の主な置き場を表す。

迷ったら以下のように判断する。

| 書きたい内容            | category |
| ----------------- | -------- |
| ゲーム感想             | game     |
| プレイログ             | game     |
| GPUやイヤホンのレビュー     | review   |
| 買ったものの感想          | review   |
| Web制作の作業メモ        | tech     |
| AstroやTailwindのメモ | tech     |
| 研究・開発・実験メモ        | works    |
| 日記・雑記             | diary    |

---

## 9. tagsの使い方

`tags` は補足キーワードとして使う。

例：

```md
tags: ["AI", "Astro", "Web制作", "GitHub Pages"]
```

### categoryとtagsの違い

| 項目       | 役割             |
| -------- | -------------- |
| category | 記事の主な分類        |
| tags     | 記事に関係する補足キーワード |

例：

```md
category: "tech"
tags: ["AI", "Astro", "Web制作", "GitHub Pages"]
```

この場合、記事の主分類は `tech`。
ただし、AIやAstroやGitHub Pagesにも関係する記事だと分かる。

---

## 10. draftの使い方

記事を下書きにしたい場合は、

```md
draft: true
```

にする。

公開したい場合は、

```md
draft: false
```

にする。

現在の実装では、`draft: true` の記事は一覧に表示されない。

### 下書き運用

記事を書き始めたばかりのとき：

```md
draft: true
```

公開してよい状態になったら：

```md
draft: false
```

に変更する。

---

## 11. 記事テンプレート

記事を書くときは、`templates/` にあるテンプレートをコピーして使う。

| テンプレート                         | 用途      |
| ------------------------------ | ------- |
| `templates/blog-template.md`   | 汎用記事    |
| `templates/game-template.md`   | ゲーム記事   |
| `templates/review-template.md` | レビュー記事  |
| `templates/tech-template.md`   | 技術メモ    |
| `templates/works-template.md`  | 開発・研究メモ |

---

## 12. 新しい記事を作る手順

### 1. テンプレートをコピーする

例：ゲーム記事を作る場合

```bash
cp templates/game-template.md src/content/blog/new-game-post.md
```

例：レビュー記事を作る場合

```bash
cp templates/review-template.md src/content/blog/new-review-post.md
```

例：技術メモを作る場合

```bash
cp templates/tech-template.md src/content/blog/new-tech-post.md
```

### 2. ファイル名を分かりやすくする

良い例：

```text
monster-hunter-return.md
rx-9070-xt-upgrade.md
build-site-with-ai.md
```

避けたい例：

```text
memo.md
test.md
new.md
article.md
```

### 3. frontmatterを編集する

最低限、以下を編集する。

```md
title:
description:
date:
category:
tags:
draft:
```

### 4. 本文を書く

本文はMarkdownで書く。

```md
# 見出し1

## 見出し2

本文を書く。

- リスト1
- リスト2
```

### 5. `draft: false` にする

記事を表示したい場合は、必ず

```md
draft: false
```

にする。

### 6. ローカルで確認する

```bash
npm run dev
```

---

## 13. 記事を追加した後に確認するページ

記事のcategoryによって、確認するページが変わる。

| category | 確認ページ                |
| -------- | -------------------- |
| diary    | `/blog`              |
| game     | `/blog` と `/games`   |
| review   | `/blog` と `/reviews` |
| tech     | `/blog`              |
| works    | `/blog` と `/works`   |

例：

`category: "game"` の記事を追加した場合、

```text
http://localhost:4321/blog
http://localhost:4321/games
```

を確認する。

---

## 14. ローカル確認の方法

開発サーバーを起動する。

```bash
npm run dev
```

表示されたURLを開く。

通常は以下。

```text
http://localhost:4321/
```

### よく確認するURL

```text
http://localhost:4321/
http://localhost:4321/blog
http://localhost:4321/games
http://localhost:4321/reviews
http://localhost:4321/works
http://localhost:4321/about
http://localhost:4321/setup
```

---

## 15. 開発サーバーの止め方

ターミナルで以下を押す。

```text
control + C
```

設定ファイルやcontent configを変更した後は、一度サーバーを止めて再起動する。

```bash
npm run dev
```

---

## 16. ビルド確認

公開前や大きな変更後は、ビルドできるか確認する。

```bash
npm run build
```

エラーが出なければOK。

ビルド後の表示を確認したい場合：

```bash
npm run preview
```

---

## 17. Gitでの管理

作業前後にGitの状態を確認する。

```bash
git status
```

変更をステージする。

```bash
git add .
```

コミットする。

```bash
git commit -m "Add blog operation manual"
```

### コミットメッセージ例

| 作業内容     | コミットメッセージ例                        |
| -------- | --------------------------------- |
| 記事追加     | `Add blog post about GPU upgrade` |
| ページ修正    | `Update games page layout`        |
| テンプレート追加 | `Add blog templates`              |
| 運用メモ追加   | `Add site operation manual`       |
| デザイン調整   | `Improve blog page styling`       |

---

## 18. 公開前チェック

公開前に以下を確認する。

* `npm run build` が成功する
* `/blog` に記事が表示される
* categoryごとのページに記事が表示される
* リンク切れがない
* `draft: true` のまま公開したい記事が残っていない
* 誤字がない
* 画像パスが間違っていない
* Gitにコミット済み

---

## 19. よくあるトラブル

### 記事が表示されない

確認すること：

* `src/content/blog/` に保存しているか
* 拡張子が `.md` になっているか
* `draft: false` になっているか
* `category` が正しいか
* frontmatterの `---` があるか
* `content.config.ts` のcategory定義に存在する値か
* 開発サーバーを再起動したか

### 保存場所ミス

OK：

```text
src/content/blog/article-name.md
```

NG：

```text
src/pages/blog/article-name.md
templates/article-name.md
docs/article-name.md
```

### categoryの書き方ミス

OK：

```md
category: "game"
```

NG：

```md
categories: ["game"]
```

### draftのままになっている

NG：

```md
draft: true
```

公開したい場合：

```md
draft: false
```

### frontmatterの区切り忘れ

OK：

```md
---
title: "記事タイトル"
description: "記事の説明"
date: 2026-06-10
category: "diary"
tags: ["tag"]
draft: false
---
```

NG：

```md
title: "記事タイトル"
description: "記事の説明"
date: 2026-06-10
category: "diary"
tags: ["tag"]
draft: false
```

### content collectionのエラー

エラー例：

```text
The collection "blog" does not exist or is empty.
```

確認すること：

* `src/content.config.ts` があるか
* `src/content/blog/` に記事があるか
* `content.config.ts` の定義と記事frontmatterが一致しているか
* `category` ではなく `categories` になっていないか
* Astroサーバーを再起動したか

### Expected ">" but found "class"

Astroファイル内でタグの `>` が抜けている可能性が高い。

例：

NG：

```astro
<a href="/blog" class="text-blue-300"
  Blogを見る
</a>
```

OK：

```astro
<a href="/blog" class="text-blue-300">
  Blogを見る
</a>
```

---

## 20. 画像を使う場合

画像を使う場合は、まず `public/` 配下に置く。

例：

```text
public/images/gpu-upgrade.jpg
```

Markdownから参照する場合：

```md
![GPU upgrade](/images/gpu-upgrade.jpg)
```

### 画像の置き場所例

```text
public/
└─ images/
   ├─ gpu-upgrade.jpg
   ├─ desk-setup.jpg
   └─ minecraft-shader.jpg
```

### 注意点

* ファイル名は英数字とハイフン中心にする
* 日本語ファイル名や空白は避ける
* 画像が大きすぎる場合は圧縮する

---

## 21. 固定ページを編集するとき

固定ページを編集する場合は、以下のファイルを触る。

| ページ     | ファイル                      |
| ------- | ------------------------- |
| Home    | `src/pages/index.astro`   |
| Games   | `src/pages/games.astro`   |
| Reviews | `src/pages/reviews.astro` |
| Setup   | `src/pages/setup.astro`   |
| Works   | `src/pages/works.astro`   |
| About   | `src/pages/about.astro`   |
| Links   | `src/pages/links.astro`   |

### 固定ページ編集時の注意

* 長文を書きすぎない
* 詳細はBlog記事へ逃がす
* 固定ページは「入口」や「棚」として使う
* デザインの統一感を保つ
* Setup / Games / Reviews は見せ方を変えて個性を出す

---

## 22. Blog一覧ページを編集するとき

Blog一覧ページは以下。

```text
src/pages/blog/index.astro
```

ここでは、全記事の取得、カテゴリ別件数、最新記事、すべての記事一覧を表示している。

記事そのものを追加したい場合は、このファイルではなく、

```text
src/content/blog/
```

にMarkdownを追加する。

---

## 23. Blog詳細ページを編集するとき

Blog詳細ページは以下。

```text
src/pages/blog/[...slug].astro
```

ここでは、Markdown記事の本文を表示している。

本文の見た目は主に以下で調整する。

```text
src/styles/global.css
```

特に `.article-body` のCSSがMarkdown本文の見た目に関係している。

---

## 24. コンポーネント

共通パーツは以下。

| ファイル                           | 役割                 |
| ------------------------------ | ------------------ |
| `src/components/Header.astro`  | ヘッダー・ナビゲーション       |
| `src/components/Footer.astro`  | フッター               |
| `src/layouts/BaseLayout.astro` | 共通レイアウト・背景・SEO基本情報 |

サイト全体の背景や共通の雰囲気を変えたい場合は、まず `BaseLayout.astro` を確認する。

---

## 25. スタイル

全体のCSSは以下。

```text
src/styles/global.css
```

ここには、Tailwindの読み込みや、アニメーション、Markdown本文用のスタイルを書く。

### 主な役割

* Tailwind CSSの読み込み
* スクロール設定
* fade-upアニメーション
* floatアニメーション
* Markdown本文の見た目
* コードブロックの見た目

---

## 26. ページ遷移アニメーション

AstroのView Transitionsを使う場合、`BaseLayout.astro` に以下が入っている。

```astro
import { ClientRouter } from 'astro:transitions';
```

`<head>` 内に以下を入れる。

```astro
<ClientRouter />
```

ページ遷移が重く感じる場合は、アニメーションのやりすぎに注意する。

---

## 27. 記事案メモ

今後書きたい記事。

### tech

* AIと会話しながら個人サイトを作った
* Astroで個人サイトを作ったメモ
* GitHub Pagesで公開するまでのメモ

### review

* RTX 4060 TiからRX 9070 XTにアップグレードした
* MONTECH XR Blackにケース交換した
* EarFun Air Pro 3を使っている感想
* ランニングシューズの使用感

### game

* モンハンに久々に復帰した
* MinecraftのMOD環境メモ
* Forza Horizonを遊んだ感想
* 最近遊んでいるゲームまとめ

### works

* EVバス電費シミュレータの概要
* STM32モータ制御実験メモ
* 自動運転ミニカー構想
* FirstTapeout関連メモ

---

## 28. 記事を書くときの考え方

記事は完成度を高くしすぎなくてよい。

このサイトでは、以下のような軽い記録でもOK。

* 後で見返すためのメモ
* 買ったものの感想
* 作業ログ
* 詰まったところの記録
* ゲームを遊んだ感想
* 設定や環境のメモ

大事なのは、完璧な記事を書くことよりも、後から見返せる形で残すこと。

---

## 29. 記事の基本構成

迷ったら以下の構成で書く。

```md
# タイトル

## 概要

この記事で書くこと。

## 背景

なぜそれをしたのか。

## やったこと / 使ったもの / 遊んだもの

具体的な内容。

## 良かったこと

良かった点。

## 気になったこと

気になった点。

## 今後

次にやりたいこと。

## まとめ

短くまとめる。
```

---

## 30. 更新作業の基本フロー

作業するときは以下の流れ。

```bash
git status
npm run dev
```

ファイルを編集する。

確認する。

```text
http://localhost:4321/
```

ビルドする。

```bash
npm run build
```

問題なければGitに記録する。

```bash
git status
git add .
git commit -m "Update site content"
```

---

## 31. 最終チェックリスト

記事を追加したら確認する。

* [ ] ファイルは `src/content/blog/` にある
* [ ] 拡張子は `.md`
* [ ] frontmatterがある
* [ ] `title` がある
* [ ] `description` がある
* [ ] `date` がある
* [ ] `category` が正しい
* [ ] `tags` が配列になっている
* [ ] 公開するなら `draft: false`
* [ ] `/blog` に表示される
* [ ] categoryに応じて `/games` `/reviews` `/works` に表示される
* [ ] 個別記事ページが開ける
* [ ] `npm run build` が成功する
* [ ] Gitにコミットした

---

## 32. 迷ったときの判断基準

### これは固定ページに書く？Blogに書く？

概要だけなら固定ページ。
詳しく書きたいならBlog。

### categoryは何にする？

主な置き場で決める。

### tagsは何を書く？

記事に関係するキーワードを書く。

### 完成してから公開する？

途中でも、見せて問題なければ公開してよい。
未完成なら `draft: true` にする。

---

## 33. 現在の運用方針まとめ

* 固定ページは棚・入口として使う
* 詳細はBlog記事に書く
* 1記事1カテゴリで運用する
* 補足情報はtagsで表す
* 記事は必ず `src/content/blog/` に保存する
* 公開記事は `draft: false`
* 迷ったらテンプレートをコピーして書く
* 大きな変更後は `npm run build` で確認する
