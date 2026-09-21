import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

const CONTACT_EMAIL = "support@runngun.fun";

const components = [
  {
    tag: "Glove",
    title: "데이터 글러브",
    description: "직접 설계하고 만든 데이터 글러브입니다. 손가락 마디마다 달린 센서 모듈이 관절 하나하나의 움직임을 기록합니다.",
    points: ["자체 개발", "Finger Joint Tracking"],
  },
  {
    tag: "Vision",
    title: "헤드 마운트 비전 모듈",
    description: "작업자의 눈높이에서 보이는 장면을 그대로 담습니다. 손이 무엇을 보고 움직였는지까지 남습니다.",
    points: ["RGB Camera", "Stereo Depth"],
  },
  {
    tag: "IR",
    title: "IR 카메라",
    description: "적외선 카메라로 손과 도구의 위치를 공간 좌표로 추적해, 글러브 데이터의 위치 기준을 잡아 줍니다.",
    points: ["Infrared Tracking", "Multi-view"],
  },
  {
    tag: "Sync",
    title: "수집 · 동기화 소프트웨어",
    description: "모든 센서를 하나의 타임라인으로 묶어 기록하고, 학습에 바로 쓸 수 있는 형태로 내보냅니다.",
    points: ["Time Sync", "Dataset Export"],
  },
];

const steps = [
  { title: "요구사항 상담", description: "수집할 작업과 로봇, 필요한 데이터 형태를 함께 정리합니다." },
  { title: "장비 구성 · 설치", description: "글러브와 카메라 구성을 정하고 수집 공간에 맞춰 설치합니다." },
  { title: "데이터 수집", description: "작업자가 장비를 착용하고 실제 작업을 하며 데이터를 모읍니다." },
  { title: "데이터셋 전달 · 운영 지원", description: "정리된 데이터셋을 전달하고 수집이 계속 돌아가도록 돕습니다." },
];

const useCases = [
  { title: "로봇 손 조작 학습", description: "사람의 손동작을 모방학습 데이터로 만들어 로봇 핸드를 학습시킵니다." },
  { title: "휴머노이드 원격 조작", description: "글러브와 시야 영상을 함께 기록해 원격 조작 데이터를 쌓습니다." },
  { title: "연구용 데이터셋 구축", description: "연구실과 기업이 자체 조작 데이터셋을 빠르게 만들 수 있습니다." },
];

const games = [
  {
    image: "/images/squishy-craft-shop.png",
    title: "말랑말랑 소품공방",
    description: "같은 소품을 합쳐 손님 주문을 채우고, 나만의 소품샵을 넓혀 가는 머지 퍼즐.",
    links: [{ label: "App Store", href: "https://apps.apple.com/kr/app/id6797182112" }],
    note: "Google Play 출시 준비 중",
  },
  {
    image: "/images/cat-llm.png",
    title: "야옹섬탐험대!",
    description: "고양이들만 사는 섬에서 동료를 모으고 보물지도 조각을 찾아 떠나는 모험.",
    links: [
      { label: "App Store", href: "https://apps.apple.com/kr/app/id6737550124" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=fun.runngun.catllm" },
    ],
  },
];

const streams = [
  { label: "Glove L", className: styles.waveGlove },
  { label: "Glove R", className: styles.waveGlove },
  { label: "RGB", className: styles.waveFrames },
  { label: "Depth", className: styles.waveFrames },
  { label: "IR", className: styles.waveDots },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.logo}>
            Run&amp;Gun
          </Link>
          <nav className={styles.nav}>
            <a href="#system">시스템</a>
            <a href="#process">도입 과정</a>
            <a href="#games">게임</a>
          </nav>
          <a href={`mailto:${CONTACT_EMAIL}`} className={styles.headerCta}>
            도입 문의
          </a>
        </div>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.heroText}>
              <p className={styles.eyebrow}>Robotics Data Capture System</p>
              <h1 className={styles.heroTitle}>
                Human Data
                <br />
                for a Physical AI World
              </h1>
              <p className={styles.heroLead}>
                데이터 글러브, 헤드 마운트 카메라, IR 카메라를 하나로 묶어
                사람의 손동작과 시야를 로봇이 배울 수 있는 데이터로 만듭니다.
              </p>
              <div className={styles.heroActions}>
                <a href={`mailto:${CONTACT_EMAIL}`} className={styles.primaryButton}>
                  도입 문의하기
                </a>
                <a href="#system" className={styles.secondaryButton}>
                  시스템 구성 보기
                </a>
              </div>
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
              <div className={styles.consoleFooter}>5 streams · synced</div>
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
            <p className={styles.sectionEyebrow}>System</p>
            <h2 className={styles.sectionTitle}>현실의 손동작을 그대로 기록하는 네 가지 구성</h2>
            <p className={styles.sectionLead}>
              필요한 구성만 골라 도입할 수 있고, 수집 규모가 커지면 같은 구성을 여러 세트로 늘리면 됩니다.
            </p>
            <div className={styles.componentGrid}>
              {components.map((item) => (
                <article key={item.title} className={styles.componentCard}>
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
            <p className={styles.sectionEyebrow}>Process</p>
            <h2 className={styles.sectionTitle}>상담부터 데이터셋까지 함께합니다</h2>
            <ol className={styles.steps}>
              {steps.map((step, index) => (
                <li key={step.title} className={styles.step}>
                  <span className={styles.stepNumber}>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>

            <div className={styles.useCases}>
              {useCases.map((useCase) => (
                <div key={useCase.title} className={styles.useCase}>
                  <h3>{useCase.title}</h3>
                  <p>{useCase.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.quote}>
          <p>&ldquo;Natural Motion, Real-World Data.&rdquo;</p>
        </section>

        <section id="games" className={styles.section}>
          <div className={styles.sectionInner}>
            <p className={`${styles.sectionEyebrow} ${styles.gamesEyebrow}`}>Games</p>
            <h2 className={styles.sectionTitle}>사용자에게 즐거움을 주는 게임도 만듭니다</h2>
            <div className={styles.gameGrid}>
              {games.map((game) => (
                <article key={game.title} className={styles.gameCard}>
                  <div className={styles.gameImage}>
                    <Image src={game.image} alt={game.title} fill sizes="120px" />
                  </div>
                  <div className={styles.gameBody}>
                    <h3>{game.title}</h3>
                    <p>{game.description}</p>
                    <div className={styles.storeLinks}>
                      {game.links.map((link) => (
                        <Link key={link.label} href={link.href} target="_blank" className={styles.storeLink}>
                          {link.label}
                        </Link>
                      ))}
                      {game.note && <span className={styles.storeNote}>{game.note}</span>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.contact}>
          <h2>로봇 데이터 수집, 함께 시작해 보세요</h2>
          <p>수집하려는 작업과 로봇을 알려 주시면 맞는 구성을 제안해 드립니다.</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className={styles.primaryButton}>
            {CONTACT_EMAIL}
          </a>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.companyInfo}>
            <h3>(주)런앤건</h3>
            <p>서울특별시 강남구 봉은사로 51길 3-3</p>
            <p>사업자등록번호: 144-88-03168</p>
            <p>이메일: {CONTACT_EMAIL}</p>
            <p>대표: 김민석</p>
          </div>
          <div className={styles.policyLinks}>
            <Link href="https://runngun.notion.site/Terms-of-Use-23db9eb685b04031b67b5ef372b9b07a" target="_blank">
              이용약관
            </Link>
            <Link href="https://runngun.notion.site/Privacy-Policy-a8a8b439a77b47c482f1f3c3b470395f" target="_blank">
              개인정보처리방침
            </Link>
          </div>
        </div>
        <p className={styles.copyRight}>© {new Date().getFullYear()} Run&amp;Gun Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}
