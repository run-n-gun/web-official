import Image from "next/image";
import Link from "next/link";
import { dictionaries, Lang } from "../i18n";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";
import styles from "./site.module.css";

const meowCats = ["1-1", "1-2", "1-3", "1-5", "1-6", "1-9"];

const GamesPage: React.FC<{ lang: Lang }> = ({ lang }) => {
  const t = dictionaries[lang].games;

  const games = [
    {
      key: "squishy",
      ...t.list.squishy,
      icon: "/images/squishy-craft-shop.png",
      links: [{ label: "App Store", href: "https://apps.apple.com/app/id6797182112" }],
      pendingStore: "Google Play",
      screenshots: ["board", "shop", "dex"].map((name, index) => ({
        src: `/images/games/squishy-${name}-${lang}.webp`,
        alt: t.list.squishy.screenshotAlt[index],
      })),
    },
    {
      key: "meow",
      ...t.list.meow,
      icon: "/images/cat-llm.png",
      links: [
        { label: "App Store", href: "https://apps.apple.com/app/id6737550124" },
        { label: "Google Play", href: "https://play.google.com/store/apps/details?id=fun.runngun.catllm" },
      ],
      pendingStore: undefined,
      screenshots: ["room1", "room3"].map((name, index) => ({
        src: `/images/games/meow-${name}.webp`,
        alt: t.list.meow.screenshotAlt[index],
      })),
    },
  ];

  return (
    <div className={styles.page}>
      <SiteHeader lang={lang} path="/games" />

      <main>
        <section className={styles.gamesHero}>
          <div className={styles.sectionInner}>
            <p className={`${styles.sectionEyebrow} ${styles.gamesEyebrow}`}>{t.eyebrow}</p>
            <h1 className={styles.sectionTitle}>{t.title}</h1>
            <p className={styles.sectionLead}>{t.lead}</p>
          </div>
        </section>

        {games.map((game) => (
          <section key={game.key} className={`${styles.gameSection} ${game.key === "meow" ? styles.gameSectionMeow : ""}`}>
            <div className={styles.sectionInner}>
              <div className={styles.gameIntro}>
                <div className={styles.gameIcon}>
                  <Image src={game.icon} alt={game.title} fill sizes="112px" />
                </div>
                <div>
                  <h2 className={styles.gameTitle}>{game.title}</h2>
                  <p className={styles.gameSubtitle}>{game.subtitle}</p>
                </div>
              </div>
              <p className={styles.gameDescription}>{game.description}</p>
              <div className={styles.storeLinks}>
                {game.links.map((link) => (
                  <Link key={link.label} href={link.href} target="_blank" className={styles.storeLink}>
                    {link.label}
                  </Link>
                ))}
                {game.pendingStore && (
                  <span className={styles.storeNote}>
                    {game.pendingStore} {t.comingSoon}
                  </span>
                )}
              </div>

              <div className={game.key === "meow" ? styles.sceneRow : styles.phoneRow}>
                {game.screenshots.map((shot) => (
                  <div key={shot.src} className={game.key === "meow" ? styles.sceneShot : styles.phoneShot}>
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes={game.key === "meow" ? "(max-width: 960px) 100vw, 560px" : "(max-width: 600px) 60vw, 300px"}
                    />
                  </div>
                ))}
              </div>

              {game.key === "meow" && (
                <div className={styles.catRow} aria-hidden="true">
                  {meowCats.map((cat) => (
                    <Image key={cat} src={`/images/games/meow-cat-${cat}.webp`} alt="" width={96} height={92} />
                  ))}
                </div>
              )}
            </div>
          </section>
        ))}
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
};

export default GamesPage;
