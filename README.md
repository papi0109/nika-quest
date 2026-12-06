# NIKA QUEST

ニカさんの静的ポートフォリオ。色鮮やかなドット絵の街を舞台に、自己紹介、技術スキル、職務経歴、開発実績と価値観を探索できます。

公開 URL [https://papi0109.github.io/nika-quest/](https://papi0109.github.io/nika-quest/)

## デザインと技術

クリーム色の会話ウィンドウ、建物型ナビゲーション、独立したキャラクタースプライトで、明るい2D RPGの街を構成しています。React、TypeScript、Vite、HTML、CSS、SVG、Canvas APIとrequestAnimationFrameを使用します。探索進捗はページを再読み込みすると0%に戻ります。モーション設定と宝箱の発見状態はブラウザに保存します。サーバーやAPIの設定は不要です。

## ローカル開発

Node.js 24を使用します。

```sh
npm ci
npm run dev
```

ローカルの `/nika-quest/` を開いてください。

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm run preview
```

E2Eはビルド済みの `dist/` を検証します。既存のChromiumを使う場合は `NIKA_CHROMIUM` に実行ファイルの絶対パスを設定できます。公開環境を検証する場合は `NIKA_TEST_URL` に末尾のスラッシュ付きのURLを設定します。

## 構成とデータの更新

| パス | 管理する内容 |
| --- | --- |
| `src/data/content.ts` | `profile` のプロフィール、`skills` のカテゴリと用途、`chapters` の時系列、`quests` の概要・担当・技術、`hobbies` と `values` |
| `src/sections/`, `src/components/` | セクションと会話ウィンドウ |
| `src/game/` | 冒険者・猫・建物のSVG、Canvas、探索進捗 |
| `src/assets/` | ページ用のオリジナルの街背景WebP |
| `src/styles/`, `public/` | スタイル、favicon、OGP、クローラー用ファイル |
| `tests/`, `.github/workflows/` | ユニット・E2EテストとPages配信 |

スキルは対応カテゴリの `items` に名称と用途を追加します。経歴は `chapters` に期間順で追加し、現職は末尾に置きます。実績は `quests` に匿名化した概要、担当、関連技術、アイコンを追加します。背景を差し替えるときは圧縮したWebPを置き、OGP画像も更新してください。冒険者は `src/assets/glasses-adventurer.png` の透過ドット絵を使っています。猫のスプライトは `Sprites.tsx` の配色とピクセル配列で編集できます。

## GitHub Pages

リポジトリの **Settings → Pages → Build and deployment → Source** で **GitHub Actions** を選択します。PRで品質チェックを行い、mainへの反映時に同じチェックを実行し、成功した場合に `dist/` をデプロイします。Pagesの設定後、必要に応じて **Actions → NIKA QUEST CI and Pages → Run workflow** からmainの配信を開始します。

ロールバックは対象の変更をrevertするPRを作成し、mainにマージして再配信します。Actionsの実行結果と公開URLを確認してください。
