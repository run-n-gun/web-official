import type { Metadata } from "next";
import GamesPage from "../../component/games-page";
import { dictionaries } from "../../i18n";

export const metadata: Metadata = {
  title: dictionaries.ko.meta.gamesTitle,
  description: dictionaries.ko.meta.gamesDescription,
  alternates: { languages: { ko: "/games", en: "/en/games" } },
};

export default function Games() {
  return <GamesPage lang="ko" />;
}
