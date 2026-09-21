import Image from "next/image";
import { dictionaries, CONTACT_EMAIL, Lang } from "../i18n";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";
import styles from "./site.module.css";

const streams = [
  { label: "Glove L", className: styles.waveGlove },
  { label: "Glove R", className: styles.waveGlove },
  { label: "RGB", className: styles.waveFrames },
  { label: "Depth", className: styles.waveFrames },
  { label: "IR", className: styles.waveDots },
];

const HomePage: React.FC<{ lang: Lang }> = ({ lang }) => {
  const t = dictionaries[lang];

  return (
    <div className={styles.page}>
      <SiteHeader lang={lang} path="/" />

      <main>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.heroText}>
              <p className={styles.eyebrow}>{t.hero.eyebrow}</p>
              <h1 className={styles.heroTitle}>
                Human Data
                <br />
                for a Physical AI World
              </h1>
              <p className={styles.heroLead}>{t.hero.lead}</p>
              <div className={styles.heroActions}>
                <a href={`mailto:${CONTACT_EMAIL}`} className={styles.primaryButton}>
                  {t.hero.primary}
                </a>
                <a href="#system" className={styles.secondaryButton}>
                  {t.hero.secondary}
                </a>
              </div>
            </div>

            <div className={styles.heroVisual}>
              <div className={styles.heroPhoto}>
                <Image
                  src="/images/robotics/wearer.webp"
                  alt={t.hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 960px) 100vw, 520px"
                />
              </div>
              <div className={styles.console} aria-hidden="true">
                <div className={styles.consoleBar}>
                  <span className={styles.recDot} />
                  REC
                  <span className={styles.consoleTime}>00:12:48</span>
                </div>
                <div className={styles.streams}>
                  {streams.map((stream) => (
                    <div key={stream.label} className={styles.stream}>
                      <span className={styles.streamLabel}>{stream.label}</span>
                      <span className={`${styles.wave} ${stream.className}`} />
                    </div>
                  ))}
                  <span className={styles.playhead} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.strip}>
          <p>Lightweight.</p>
          <p>Accurate.</p>
          <p>Scalable.</p>
        </section>

        <section id="system" className={styles.section}>
          <div className={styles.sectionInner}>
            <p className={styles.sectionEyebrow}>{t.system.eyebrow}</p>
            <h2 className={styles.sectionTitle}>{t.system.title}</h2>
            <p className={styles.sectionLead}>{t.system.lead}</p>

            <div className={styles.gallery}>
              <figure className={`${styles.galleryItem} ${styles.galleryMain}`}>
                <Image src="/images/robotics/glove.webp" alt={t.gallery.glove.alt} fill sizes="(max-width: 600px) 100vw, 560px" />
                <figcaption>{t.gallery.glove.caption}</figcaption>
              </figure>
              <figure className={styles.galleryItem}>
                <Image src="/images/robotics/vision.webp" alt={t.gallery.vision.alt} fill sizes="(max-width: 600px) 100vw, 540px" />
                <figcaption>{t.gallery.vision.caption}</figcaption>
              </figure>
              <figure className={styles.galleryItem}>
                <Image src="/images/robotics/parts.webp" alt={t.gallery.parts.alt} fill sizes="(max-width: 600px) 100vw, 540px" />
                <figcaption>{t.gallery.parts.caption}</figcaption>
              </figure>
            </div>

            <div className={styles.componentGrid}>
              {t.system.components.map((item) => (
                <article key={item.tag} className={styles.componentCard}>
                  <span className={styles.componentTag}>{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <ul className={styles.chips}>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className={`${styles.section} ${styles.sectionMuted}`}>
          <div className={styles.sectionInner}>
            <p className={styles.sectionEyebrow}>{t.process.eyebrow}</p>
            <h2 className={styles.sectionTitle}>{t.process.title}</h2>
            <ol className={styles.steps}>
              {t.process.steps.map((step, index) => (
                <li key={step.title} className={styles.step}>
                  <span className={styles.stepNumber}>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>

            <div className={styles.useCases}>
              {t.process.useCases.map((useCase) => (
                <div key={useCase.title} className={styles.useCase}>
                  <h3>{useCase.title}</h3>
                  <p>{useCase.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.quote}>
          <Image src="/images/robotics/glove-side.webp" alt="" fill sizes="100vw" className={styles.quoteImage} />
          <p>&ldquo;Natural Motion, Real-World Data.&rdquo;</p>
        </section>

        <section className={styles.contact}>
          <h2>{t.contact.title}</h2>
          <p>{t.contact.lead}</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className={styles.primaryButton}>
            {CONTACT_EMAIL}
          </a>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
};

export default HomePage;
