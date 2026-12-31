# ポートフォリオサイト

このリポジトリは、 [Next.js](https://nextjs.org)を使用したポートフォリオサイトのソースコードです。

プロジェクトは [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app) を使用して初期設定しました。

## デプロイについて

このサイトは [Vercel Platform](https://vercel.com) を利用してホストしています。

現在公開しているポートフォリオサイトは、以下のURLでご覧いただけます。

## **サイトURL**

[https://www.kabu-engineer.com](https://www.kabu-engineer.com)

## 開発環境の準備

Node.js 20.9 以上が必要です。リポジトリをクローンしてディレクトリに移動してから、以下のコマンドで開発サーバーを起動します。

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

## 本番環境の準備

本番ビルドを作成

```bash
npm run build
```

本番ビルドでサーバーを起動

```bash
npm start
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開くと、開発中のサイトを確認できます。

## 掲載内容の更新

自己紹介・News・趣味・写真の一覧は [`app/profile.ts`](app/profile.ts) にまとめています。

写真を足すときは、長辺 1600px の JPEG に変換し、位置情報などのメタデータを削除してから `public/images` に置きます。このリポジトリは公開されています。

```bash
# ImageMagick を使う例（macOS）
magick input.heic -auto-orient -resize '1600x1600>' -profile "/System/Library/ColorSync/Profiles/sRGB Profile.icc" -strip -quality 82 output.jpg
```
