import Link from "next/link";
import { dictionaries, CONTACT_EMAIL, Lang, localePath } from "../i18n";
import styles from "./site.module.css";

interface SiteHeaderProps {
  lang: Lang;
  path: string;
}

const SiteHeader: React.FC<SiteHeaderProps> = ({ lang, path }) => {
  const t = dictionaries[lang].nav;
  const home = localePath(lang, "/");

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link href={home} className={styles.logo}>
          Run&amp;Gun
        </Link>
        <nav className={styles.nav}>
          <Link href={`${home}#system`}>{t.system}</Link>
          <Link href={`${home}#process`}>{t.process}</Link>
          <Link href={localePath(lang, "/games")} className={path === "/games" ? styles.navActive : undefined}>
            {t.games}
          </Link>
        </nav>
        <div className={styles.langSwitch}>
          <Link href={localePath("ko", path)} className={lang === "ko" ? styles.langActive : undefined} hrefLang="ko">
            KO
          </Link>
          <Link href={localePath("en", path)} className={lang === "en" ? styles.langActive : undefined} hrefLang="en">
            EN
          </Link>
        </div>
        <a href={`mailto:${CONTACT_EMAIL}`} className={styles.headerCta}>
          {t.contact}
        </a>
      </div>
    </header>
  );
};

export default SiteHeader;
