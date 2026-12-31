import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import '@radix-ui/themes/styles.css';
// Radix のスタイルを上書きできるように、後から読み込む
import "./globals.css";
import { Theme } from '@radix-ui/themes';

const inter = Inter({ subsets: ["latin"] });

const title = "株丹優一郎のポートフォリオ";
const description = "株丹優一郎のエンジニアポートフォリオサイトです。";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kabu-engineer.com"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: title, locale: "ja_JP", type: "website" },
  twitter: { card: "summary", title, description, creator: "@kabu0913" },
};

export const viewport: Viewport = {
  themeColor: "#111113",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={inter.className} style={{ margin: 0, padding: 0, backgroundColor: '#111113' }}>
        <Theme appearance="dark" accentColor="blue" radius="medium">
          {children}
        </Theme>
      </body>
    </html>
  );
}
