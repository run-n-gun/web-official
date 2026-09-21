import type { Metadata } from "next";
import GamesPage from "../../../component/games-page";
import { dictionaries } from "../../../i18n";

export const metadata: Metadata = {
  title: dictionaries.en.meta.gamesTitle,
  description: dictionaries.en.meta.gamesDescription,
  alternates: { languages: { ko: "/games", en: "/en/games" } },
};

export default function Games() {
  return <GamesPage lang="en" />;
}
