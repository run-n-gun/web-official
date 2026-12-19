import Link from "next/link";
import { dictionaries, CONTACT_EMAIL, Lang } from "../i18n";
import styles from "./site.module.css";

const SiteFooter: React.FC<{ lang: Lang }> = ({ lang }) => {
  const t = dictionaries[lang].footer;

  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.companyInfo}>
          <h3>{t.company}</h3>
          <p>{t.address}</p>
          <p>{t.businessNumber}</p>
          {/* ([김민석] 12/19 "홈페이지 반영해줘도 돼") */}
          <p>{t.mailOrderNumber}</p>
          <p>
            {t.email}: {CONTACT_EMAIL}
          </p>
          <p>{t.ceo}</p>
        </div>
        <div className={styles.policyLinks}>
          <Link href="https://runngun.notion.site/Terms-of-Use-23db9eb685b04031b67b5ef372b9b07a" target="_blank">
            {t.terms}
          </Link>
          <Link href="https://runngun.notion.site/Privacy-Policy-a8a8b439a77b47c482f1f3c3b470395f" target="_blank">
            {t.privacy}
          </Link>
        </div>
      </div>
      <p className={styles.copyRight}>© {new Date().getFullYear()} Run&amp;Gun Inc. All rights reserved.</p>
    </footer>
  );
};

export default SiteFooter;
