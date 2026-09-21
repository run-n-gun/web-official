import type { Metadata } from "next";
import { dictionaries } from "../i18n";
import RootLayout from "../component/root-layout";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.runngun.fun"),
  title: dictionaries.ko.meta.title,
  description: dictionaries.ko.meta.description,
  alternates: { languages: { ko: "/", en: "/en" } },
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootLayout lang="ko">{children}</RootLayout>;
}
