import type { Metadata, Viewport } from "next";
import "./globals.css";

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
      <body>{children}</body>
    </html>
  );
}
