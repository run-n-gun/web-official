export type Lang = "ko" | "en";

export const CONTACT_EMAIL = "support@runngun.fun";

// "/" is Korean and "/en" is English, so existing Korean URLs keep working.
export const localePath = (lang: Lang, path: string) => (lang === "ko" ? path : `/en${path === "/" ? "" : path}`);

const ko = {
  meta: {
    title: "Run&Gun | Robotics Data Capture System",
    description:
      "직접 만든 데이터 글러브와 헤드 마운트 카메라, IR 카메라로 사람의 손동작과 시야를 로봇 학습 데이터로 만드는 수집 시스템.",
    gamesTitle: "Run&Gun | Games",
    gamesDescription: "런앤건이 만든 게임, 말랑말랑 소품공방과 야옹섬탐험대!",
  },
  nav: { system: "시스템", process: "도입 과정", games: "게임", contact: "도입 문의" },
  hero: {
    eyebrow: "Robotics Data Capture System",
    lead: "직접 만든 데이터 글러브와 헤드 마운트 카메라, IR 카메라를 하나로 묶어 사람의 손동작과 시야를 로봇이 배울 수 있는 데이터로 만듭니다.",
    primary: "도입 문의하기",
    secondary: "시스템 구성 보기",
    imageAlt: "데이터 글러브와 헤드 마운트 비전 모듈을 착용한 작업자",
  },
  gallery: {
    glove: { alt: "데이터 글러브 손바닥 쪽", caption: "자체 개발 데이터 글러브" },
    vision: { alt: "헤드 마운트 비전 모듈", caption: "헤드 마운트 비전 모듈" },
    parts: { alt: "손가락 센서 모듈과 손등 본체", caption: "마디별 센서 모듈" },
  },
  system: {
    eyebrow: "System",
    title: "현실의 손동작을 그대로 기록하는 네 가지 구성",
    lead: "필요한 구성만 골라 도입할 수 있고, 수집 규모가 커지면 같은 구성을 여러 세트로 늘리면 됩니다.",
    components: [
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
    ],
  },
  process: {
    eyebrow: "Process",
    title: "상담부터 데이터셋까지 함께합니다",
    steps: [
      { title: "요구사항 상담", description: "수집할 작업과 로봇, 필요한 데이터 형태를 함께 정리합니다." },
      { title: "장비 구성 · 설치", description: "글러브와 카메라 구성을 정하고 수집 공간에 맞춰 설치합니다." },
      { title: "데이터 수집", description: "작업자가 장비를 착용하고 실제 작업을 하며 데이터를 모읍니다." },
      { title: "데이터셋 전달 · 운영 지원", description: "정리된 데이터셋을 전달하고 수집이 계속 돌아가도록 돕습니다." },
    ],
    useCases: [
      { title: "로봇 손 조작 학습", description: "사람의 손동작을 모방학습 데이터로 만들어 로봇 핸드를 학습시킵니다." },
      { title: "휴머노이드 원격 조작", description: "글러브와 시야 영상을 함께 기록해 원격 조작 데이터를 쌓습니다." },
      { title: "연구용 데이터셋 구축", description: "연구실과 기업이 자체 조작 데이터셋을 빠르게 만들 수 있습니다." },
    ],
  },
  contact: {
    title: "로봇 데이터 수집, 함께 시작해 보세요",
    lead: "수집하려는 작업과 로봇을 알려 주시면 맞는 구성을 제안해 드립니다.",
  },
  games: {
    eyebrow: "Games",
    title: "사용자에게 즐거움을 주는 게임을 만듭니다",
    lead: "재밌고 신나고 빠르게. 런앤건이 만든 게임을 소개합니다.",
    comingSoon: "출시 준비 중",
    list: {
      squishy: {
        title: "말랑말랑 소품공방",
        subtitle: "합치고 납품하는 소품샵 머지 퍼즐",
        description:
          "같은 소품 둘을 겹치면 더 예쁜 소품으로! 손님 주문을 채우고 진열대를 하나씩 들여 나만의 소품샵을 키워 보세요. 시간에 쫓기지 않는 느긋한 머지 퍼즐이에요.",
        screenshotAlt: ["머지 보드", "소품샵 진열대", "소품 도감"],
      },
      meow: {
        title: "야옹섬탐험대!",
        subtitle: "고양이와 함께 떠나는 섬 탐험",
        description:
          "눈을 떠보니 고양이들만 사는 신비로운 섬, 야옹섬! 고양이 동료를 모으고 보물지도 조각을 찾아 숲의 섬부터 궁전섬까지 다섯 개의 섬을 탐험해 보세요.",
        titleAlt: "야옹섬탐험대! 타이틀 화면",
        islands: ["숲의 섬", "얼음섬", "사막섬", "해변섬", "궁전섬"],
      },
    },
  },
  footer: {
    company: "(주)런앤건",
    // ([김민석] 12/19 "홈페이지 반영해줘도 돼") 주소에 301호, 통신판매업 신고번호
    // address: "서울특별시 강남구 봉은사로 51길 3-3",
    address: "서울특별시 강남구 봉은사로51길 3-3, 301호",
    businessNumber: "사업자등록번호: 144-88-03168",
    mailOrderNumber: "통신판매업 신고번호: 제2025-서울강남-02557호",
    email: "이메일",
    ceo: "대표: 김민석",
    terms: "이용약관",
    privacy: "개인정보처리방침",
  },
};

export type Dictionary = typeof ko;

const en: Dictionary = {
  meta: {
    title: "Run&Gun | Robotics Data Capture System",
    description:
      "A capture system that turns human hand motion and first-person vision into robot training data, built around our own data glove, a head-mounted camera and IR cameras.",
    gamesTitle: "Run&Gun | Games",
    gamesDescription: "Games made by Run&Gun: Squishy Craft Shop and Meow Island!",
  },
  nav: { system: "System", process: "Process", games: "Games", contact: "Contact" },
  hero: {
    eyebrow: "Robotics Data Capture System",
    lead: "Our own data glove, a head-mounted camera and IR cameras work as one system, turning how people see and use their hands into data robots can learn from.",
    primary: "Contact us",
    secondary: "See the system",
    imageAlt: "An operator wearing the data gloves and head-mounted vision module",
  },
  gallery: {
    glove: { alt: "Palm side of the data glove", caption: "In-house data glove" },
    vision: { alt: "Head-mounted vision module", caption: "Head-mounted vision module" },
    parts: { alt: "Finger sensor modules and the back-of-hand unit", caption: "Per-joint sensor modules" },
  },
  system: {
    eyebrow: "System",
    title: "Four parts that record real hand motion as it happens",
    lead: "Start with only the parts you need. When you need more data, add more identical sets.",
    components: [
      {
        tag: "Glove",
        title: "Data Glove",
        description: "Designed and built in-house. Sensor modules on every finger segment record the motion of each joint.",
        points: ["In-house", "Finger Joint Tracking"],
      },
      {
        tag: "Vision",
        title: "Head-mounted Vision Module",
        description: "Captures the scene from the operator's eye level, so you know what the hands were looking at when they moved.",
        points: ["RGB Camera", "Stereo Depth"],
      },
      {
        tag: "IR",
        title: "IR Camera",
        description: "Infrared cameras track hands and tools in 3D space, giving the glove data a positional reference.",
        points: ["Infrared Tracking", "Multi-view"],
      },
      {
        tag: "Sync",
        title: "Capture & Sync Software",
        description: "Records every sensor on a single timeline and exports it in a form ready for training.",
        points: ["Time Sync", "Dataset Export"],
      },
    ],
  },
  process: {
    eyebrow: "Process",
    title: "With you from first call to finished dataset",
    steps: [
      { title: "Requirements", description: "We define the tasks, the robot and the data format you need." },
      { title: "Setup", description: "We choose the glove and camera setup and install it in your capture space." },
      { title: "Data Capture", description: "Operators wear the gear and perform real tasks while data is recorded." },
      { title: "Delivery & Support", description: "We deliver the processed dataset and keep your capture running." },
    ],
    useCases: [
      { title: "Robot hand manipulation", description: "Turn human hand motion into imitation learning data for robot hands." },
      { title: "Humanoid teleoperation", description: "Record glove data together with first-person video to build teleoperation data." },
      { title: "Research datasets", description: "Labs and companies can build their own manipulation datasets quickly." },
    ],
  },
  contact: {
    title: "Start capturing robot data with us",
    lead: "Tell us the task and the robot, and we will suggest the right setup.",
  },
  games: {
    eyebrow: "Games",
    title: "We make games that bring people joy",
    lead: "Fun, exciting and fast. Here are the games Run&Gun has made.",
    comingSoon: "Coming soon",
    list: {
      squishy: {
        title: "Squishy Craft Shop",
        subtitle: "Merge Puzzle: Cute & Cozy",
        description:
          "Merge two identical items into something even cuter! Fill customer orders, add shelves one by one and grow your very own little shop. A cozy merge puzzle with no timers.",
        screenshotAlt: ["Merge board", "Shop shelves", "Item catalog"],
      },
      meow: {
        title: "Meow Island!",
        subtitle: "An island adventure with cats",
        description:
          "You wake up on a mysterious island where only cats live. Gather feline companions, collect treasure map pieces and explore five islands, from the Forest Island to the Palace Island.",
        titleAlt: "Meow Island! title screen",
        islands: ["Forest Island", "Ice Island", "Desert Island", "Beach Island", "Palace Island"],
      },
    },
  },
  footer: {
    company: "Run&Gun Inc.",
    // ([김민석] 12/19 "홈페이지 반영해줘도 돼") 주소에 301호, 통신판매업 신고번호
    // address: "3-3, Bongeunsa-ro 51-gil, Gangnam-gu, Seoul, Republic of Korea",
    address: "#301, 3-3, Bongeunsa-ro 51-gil, Gangnam-gu, Seoul, Republic of Korea",
    businessNumber: "Business Registration No. 144-88-03168",
    mailOrderNumber: "Mail-order Business Report No. 2025-Seoul Gangnam-02557",
    email: "Email",
    ceo: "CEO: Minseok Kim",
    terms: "Terms of Use",
    privacy: "Privacy Policy",
  },
};

export const dictionaries: Record<Lang, Dictionary> = { ko, en };
