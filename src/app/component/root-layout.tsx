import localFont from "next/font/local";
import { Lang } from "../i18n";
import "../globals.css";

const geistSans = localFont({
  src: "../fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "../fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

// Korean and English each have their own root layout so <html lang> matches the page.
const RootLayout = ({ lang, children }: { lang: Lang; children: React.ReactNode }) => {
  return (
    <html lang={lang}>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
};

export default RootLayout;
