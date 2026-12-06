(function () {
  const PROJECTS = [
    {
      id: "ihab-speechear",
      category: "product",
      badge: { ko: "재직중 · Live", en: "Current · Live" },
      company: "iHAB (아이해브)",
      period: "2026.01 – Present",
      role: {
        ko: "BX · UI/UX Designer & 말귀 PM / Programmer",
        en: "BX · UI/UX Designer & Speechear PM / Programmer",
      },
      engine: "Web (React/TS) · Brand System · Healthcare UX",
      title: {
        ko: "말귀 (Speechear) & iHAB BX",
        en: "Speechear (말귀) & iHAB Brand System",
      },
      summary: {
        ko: "청각 인지·듣기 훈련 웹/앱 서비스 '말귀'의 PM·프론트엔드 개발과 아이해브 전사·제품군 BX/UI/UX 리뉴얼을 주도하고 있습니다.",
        en: "Leading product management, frontend engineering for Speechear, and full BX/UI/UX architecture across iHAB's digital healthcare suite.",
      },
      customThumb: "ihab",
      customThumbSub: "Digital Healthcare · BX · UI/UX · PM · Dev",
      tags: ["BX", "UI/UX", "PM", "Frontend Dev", "Healthcare"],
      externalLink: {
        url: "https://speechear-v2.ihab.co.kr/",
        label: { ko: "말귀 라이브 서비스 열기 ↗", en: "Open Speechear Live ↗" },
      },
      highlights: {
        ko: [
          "청각 훈련 서비스 '말귀(speechear-v2.ihab.co.kr)' 프로덕트 기획, QA/로드맵 관리(PM) 및 프론트엔드·어드민 직접 구현",
          "아이해브(iHAB), 말귀, 청력테스트 Pro, 소리방향성 시스템의 타깃별 브랜드 아키텍처·메시지·비주얼 아이덴티티 정립",
          "병원·임상 현장용 '소리방향성 시스템 V2' 및 '청력테스트 Pro' 소프트웨어 UI/UX 설계 지원",
        ],
        en: [
          "Owning product roadmap, UX/UI, QA, and frontend implementation for Speechear (speechear-v2.ihab.co.kr)",
          "Restructured brand architecture and visual identity across iHAB corporate and three core healthcare products",
          "Designed clinical UI/UX flows for Hearing Test Pro and iHAB Sound Localization System V2",
        ],
      },
      gallery: [],
    },
    {
      id: "inzoi",
      category: "game",
      badge: { ko: "PC · Unreal Engine", en: "PC · Unreal Engine" },
      company: "KRAFTON (크래프톤)",
      period: "2023.03 – 2024.01",
      role: { ko: "Game UI/UX Designer (2인 팀)", en: "Game UI/UX Designer" },
      engine: "Unreal Engine · UI Material/Shader · Prototyping",
      title: { ko: "inZOI", en: "inZOI" },
      summary: {
        ko: "크래프톤의 차세대 인생 시뮬레이션 게임 inZOI의 초기 UI/UX 방향 정립, BI 초안, 건축·커스터마이즈·타임머신·스마트폰 UX를 설계했습니다.",
        en: "Shaped early UI/UX foundations, title BI explorations, Build/Customize UX, Time Machine, and in-game Smartphone UX for KRAFTON's life simulation game.",
      },
      thumb: "../assets/img/inzoi_hero.jpg",
      tags: ["Game UI/UX", "Unreal Engine", "BI", "Prototyping", "AI Material UX"],
      highlights: {
        ko: [
          "프로젝트 타이틀 BI 초안 및 초기 2인 UI/UX 팀의 개발 가이드·스펙 문서화 수행",
          "건축·오브젝트 배치 UX, Stable Diffusion 기반 가구 머티리얼 생성·편집 커스터마이즈 UI 설계",
          "타임머신, 고양이 오퍼레이터, 대화 선택지·이모지 애니메이션, 인게임 스마트폰 앱 UX 및 프로토타이핑",
        ],
        en: [
          "Created initial title BI explorations, UI design specifications, and Unreal UI Material/Shader assets",
          "Designed Architecture/Object Placement and Stable Diffusion-powered furniture material customization UX",
          "Prototyped Time Machine, Cat Operator, dialogue emotion UI, and full in-game Smartphone app flows",
        ],
      },
      gallery: [
        { src: "../assets/img/inzoi_hero.jpg", caption: { ko: "inZOI 프로젝트 키 비주얼", en: "inZOI Key Visual" } },
        { src: "../assets/img/inzoi_bi.jpg", caption: { ko: "타이틀 BI 초기 시안 탐색 (고양이 · 201호 · 신의 조력자 키워드)", en: "Early Title BI Explorations" } },
        { src: "../assets/img/inzoi_build.jpg", caption: { ko: "건축 · 오브젝트 배치 UX/UI 및 가변 카테고리 아이콘 시스템", en: "Build Mode & Object Placement UI + Icon System" } },
        { src: "../assets/img/inzoi_custom.jpg", caption: { ko: "가구 커스터마이즈 및 Stable Diffusion 머티리얼 생성 UX", en: "Furniture Customization & AI Material Generation UX" } },
        { src: "../assets/img/inzoi_timemachine.jpg", caption: { ko: "타임머신 이벤트 자동 저장 기준 역제안 및 타임라인 UI", en: "Time Machine Timeline UI & Auto-Save UX Proposal" } },
        { src: "../assets/img/inzoi_cat.jpg", caption: { ko: "고양이 오퍼레이터 정보 위계 설계 및 아이콘 가이드", en: "Cat Operator Information Hierarchy & Iconography" } },
        { src: "../assets/img/inzoi_phone.jpg", caption: { ko: "인게임 스마트폰(직업·메시지·연락처) 앱 UX 프로토타입", en: "In-Game Smartphone App UX & Interactive Prototype" } },
      ],
    },
    {
      id: "wad",
      category: "game",
      badge: { ko: "Unity · 1인 아트/UI", en: "Unity · Solo Art & UI" },
      company: "KRAFTON Endurance Team",
      period: "2024.02 – 2024.07",
      role: { ko: "Game UI/UX Designer (1인 아트/UI 담당)", en: "Game UI/UX Designer (Solo Art & UI)" },
      engine: "Unity 3D · Prefab · 3D & UI Resources",
      title: { ko: "Project WAD (Internal)", en: "Project WAD (Internal)" },
      summary: {
        ko: "크래프톤 Endurance 팀에서 1인 아트/UI 담당으로 3개월 내 아트 방향성, UI/UX, 3D 리소스 및 Unity 프리팹을 구축해 사내 테스트 빌드를 완성했습니다.",
        en: "Served as solo Art & UI/UX Designer in KRAFTON Endurance Team, delivering art direction, UI/UX, 3D assets, and Unity prefabs for an internal playtest build in 3 months.",
      },
      customThumb: "wad",
      customThumbSub: "KRAFTON Endurance Team · Internal Playtest Build",
      tags: ["Game UI/UX", "Unity 3D", "Art Direction", "Solo Art/UI"],
      highlights: {
        ko: [
          "1인 아트팀 체제로 실무 3개월 내 시안, UI/UX, 3D 리소스, Unity 프리팹 제작 및 관리 총괄",
          "빠른 검증을 위한 프로덕트 완성도 확보 및 사내 테스트 마일스톤 달성",
          "미공개 사내 프로젝트로 대외 이미지 대신 역할 및 성과 요약으로 정리",
        ],
        en: [
          "Owned end-to-end visual direction, UI/UX, 3D assets, and Unity prefabs as a solo artist/designer",
          "Shipped a complete internal playtest milestone within a 3-month production window",
          "Visuals omitted due to internal project confidentiality",
        ],
      },
      gallery: [],
    },
    {
      id: "defense-derby",
      category: "game",
      badge: { ko: "글로벌 출시 · 1인 리드", en: "Global Launch · Solo Lead" },
      company: "RisingWings (크래프톤 산하)",
      period: "2021.12 – 2023.02",
      role: { ko: "1인 Game UI/UX Designer (컨셉 리드)", en: "Solo Game UI/UX Designer (Lead)" },
      engine: "Unity 3D · UGUI · Prefab · Prototyping",
      title: { ko: "Defense Derby : Rule the Kingdom", en: "Defense Derby : Rule the Kingdom" },
      summary: {
        ko: "4인 실시간 경매 디펜스 게임의 1인 UI/UX 디자이너로 합류해 4개월 내 전체 UI 컨셉·핵심 기능을 완성하고 글로벌 런칭을 이끌었습니다.",
        en: "Joined as sole Game UI/UX Designer for a 4-player real-time auction tower defense game, completing core UI direction and flows in 4 months through global launch.",
      },
      thumb: "../assets/img/dd_hero.jpg",
      tags: ["Game UI/UX", "Unity 3D", "Solo Lead", "Auction UX", "Global Launch"],
      highlights: {
        ko: [
          "개발 8개월 차 합류 후 4개월 내 전체 UI 컨셉 정립, 로비·캐슬·던전·덱·경매 등 핵심 화면 디자인 완료",
          "실시간 심리전 핵심인 인게임 경매 배팅 인터랙션을 직접 프로토타이핑하여 개발팀과 구현 완성",
          "이벤트 프리팹 모듈화·컬러 클래스화로 라이브 서비스 리소스 관리 및 최적화 정책 확립",
        ],
        en: [
          "Established full UI direction and shipped core screens (Lobby, Castle, Dungeon, Deck, Auction) within 4 months",
          "Built interactive prototypes for real-time auction bidding to align feel and timing with engineers",
          "Architected modular event prefabs and color-class systems for scalable live-ops maintenance",
        ],
      },
      gallery: [
        { src: "../assets/img/dd_hero.jpg", caption: { ko: "Defense Derby : Rule the Kingdom 키 비주얼", en: "Key Visual" } },
        { src: "../assets/img/dd_lobby.jpg", caption: { ko: "로비 · 상점 · 길드 — 최소 뎁스로 모드 접근성을 높인 UX", en: "Lobby, Shop & Guild UX" } },
        { src: "../assets/img/dd_auction.jpg", caption: { ko: "인게임 실시간 경매 UI 및 배팅 인터랙션 연출", en: "In-Game Real-Time Auction UI & Bidding Feedback" } },
        { src: "../assets/img/dd_deck.jpg", caption: { ko: "전체 스크롤 방식과 카테고리 집중도를 높인 덱 관리 UI", en: "Deck Management UI" } },
        { src: "../assets/img/dd_cards.jpg", caption: { ko: "6단계 등급 및 정예 구분 카드/슬롯 시스템", en: "6-Tier Card & Slot Visual System" } },
        { src: "../assets/img/dd_gacha.jpg", caption: { ko: "영웅·디펜더 대비 배경을 활용한 뽑기 연출", en: "Summon / Gacha Presentation" } },
        { src: "../assets/img/dd_event.jpg", caption: { ko: "프리팹·컬러 클래스 분리 구조의 라이브 이벤트 템플릿", en: "Modular Live-Ops Event Templates" } },
      ],
    },
    {
      id: "dotdot",
      category: "indie",
      badge: { ko: "1인 개발 · Mobile & Steam", en: "Solo Indie · Mobile & Steam" },
      company: "giihan (Solo Project)",
      period: "2021.04 – Present",
      role: { ko: "1인 기획 · 캐릭터 · UI/UX · Unity C# 개발", en: "Solo Creator (Design, Art, UI/UX, C# Dev)" },
      engine: "Unity 3D · C# · Mobile & Steam PC",
      title: { ko: "DOTDOT : Stop the germs!", en: "DOTDOT : Stop the germs!" },
      summary: {
        ko: "기획부터 캐릭터, UI/UX, Unity C# 코딩까지 1인으로 완성해 양대 마켓에 출시하고 Lion Studios 퍼블리싱 1단계를 거쳤으며, 현재 Steam 버전을 개발 중입니다.",
        en: "Solo-developed mobile defense game from concept to Unity C# launch on App Store & Google Play (Lion Studios Phase 1), now expanding to Steam PC.",
      },
      thumb: "../assets/img/dotdot_hero.jpg",
      tags: ["Solo Dev", "Unity C#", "Character", "Steam In-Dev"],
      externalLink: {
        url: "../DOTDOT/",
        label: { ko: "DOTDOT 공식 페이지 보기 →", en: "Visit DOTDOT Official Page →" },
      },
      highlights: {
        ko: [
          "기획, 6종 캐릭터 디자인, UI/UX, Unity C# 프로그래밍 및 스토어 출시 전 과정 1인 수행",
          "출시 후 Lion Studios와 퍼블리싱 1단계 테스트 및 SDK 연동 경험 보유",
          "2025~2026: PC Steam 버전(DOTDOT ver.steam)으로 시스템·콘텐츠 확장 개발 진행 중",
        ],
        en: [
          "Handled game design, 6-character roster, UI/UX, and Unity C# programming solo through store launch",
          "Completed Lion Studios publishing Phase 1 testing and SDK integration",
          "Currently expanding into PC Steam Edition (DOTDOT ver.steam)",
        ],
      },
      videoEmbed: "https://www.youtube.com/embed/SHS8Ldtrna4",
      gallery: [
        { src: "../assets/img/dotdot_hero.jpg", caption: { ko: "DOTDOT : Stop the germs! 키 비주얼", en: "DOTDOT Key Visual" } },
        { src: "../assets/img/dotdot_chars.jpg", caption: { ko: "역할이 직관적으로 구분되는 6종 캐릭터(JI·Sang·E·Ha·Ddo·Yooo)", en: "6 Distinct Playable Characters" } },
        { src: "../assets/img/dotdot_lobby.jpg", caption: { ko: "미니멀하고 명쾌한 로비 및 성장 UI", en: "Minimal Lobby & Upgrade UI" } },
        { src: "../assets/img/dotdot_ingame.jpg", caption: { ko: "드래그 머지 튜토리얼 및 인게임 HUD", en: "Drag-to-Merge Tutorial & In-Game HUD" } },
      ],
    },
    {
      id: "maybe",
      category: "game",
      badge: { ko: "글로벌 라이브 · 1인 전담", en: "Global Live · Solo UI/UX" },
      company: "Cinamon Games / VONVON",
      period: "2018.08 – 2021.04",
      role: { ko: "1인 Game UI/UX Designer", en: "Solo Game UI/UX Designer" },
      engine: "Unity 3D · Atlas · Prefab · RichText",
      title: { ko: "maybe: 내가 만드는 이야기", en: "maybe: Interactive Stories" },
      summary: {
        ko: "여성향 비주얼 노벨 플랫폼 'maybe'의 1인 UI/UX 디자이너로 초기 개발부터 국내·글로벌 런칭 및 라이브 서비스, 다수 소설 타이틀 BI를 총괄했습니다.",
        en: "Sole Game UI/UX Designer for visual novel platform 'maybe' from initial launch to global live ops, including localized resource policies and 20+ story title logos.",
      },
      thumb: "../assets/img/maybe_hero.jpg",
      tags: ["Game UI/UX", "Global Live", "Unity 3D", "Title BI"],
      highlights: {
        ko: [
          "플랫폼보다 각 작품의 개성이 돋보이는 중립적·확장형 UI 시스템 설계로 높은 유저 만족도 확보",
          "글로벌 다국어 대응을 위한 텍스트 분리형 배너·Unity RichText 정책 및 프리팹·텍스처 분리 구조 구축",
          "세로 화면 몰입감을 높이는 자이로센서 이벤트 씬 기획 제안 및 20종 이상의 작품 타이틀 로고 제작",
        ],
        en: [
          "Designed a neutral, content-first UI system so diverse stories shine without visual clash",
          "Built text-free banner & Unity RichText pipelines for seamless multi-language global live-ops",
          "Proposed gyroscope-driven vertical event scenes and crafted 20+ story title logos",
        ],
      },
      gallery: [
        { src: "../assets/img/maybe_hero.jpg", caption: { ko: "maybe 플랫폼 키 비주얼", en: "maybe Key Visual" } },
        { src: "../assets/img/maybe_main.jpg", caption: { ko: "메인 피드 · 이어하기 · 추천 카테고리 UI", en: "Main Feed & Discovery UI" } },
        { src: "../assets/img/maybe_lobby.jpg", caption: { ko: "작품별 컬러·이미지가 동적으로 적용되는 소설 로비", en: "Dynamic Per-Story Lobby UI" } },
        { src: "../assets/img/maybe_dialog.jpg", caption: { ko: "가변 텍스트·클립 연출에 대응하는 인게임 대화 UI", en: "In-Game Dialogue System" } },
        { src: "../assets/img/maybe_shop.jpg", caption: { ko: "주간 교체형 이벤트 상점 및 패키지 레이아웃", en: "Live-Ops Shop & Package Layout" } },
        { src: "../assets/img/maybe_titles.jpg", caption: { ko: "국내외 주요 연재작 타이틀 BI 디자인 컬렉션", en: "Story Title Logo Collection" } },
      ],
    },
    {
      id: "project-at",
      category: "game",
      badge: { ko: "Prototype · North America", en: "Prototype · North America" },
      company: "CookApps Play (쿡앱스플레이)",
      period: "2018.02 – 2018.07",
      role: { ko: "Game UI/UX Designer", en: "Game UI/UX Designer" },
      engine: "Unity 3D · Concept Art · Wireframe",
      title: { ko: "Project AT", en: "Project AT" },
      summary: {
        ko: "북미 타깃 운송 시뮬레이션 모바일 게임의 초기 아트 컨셉, 3D 방향 전환 시안, 아이콘 및 전체 UI/UX 와이어프레임을 제작했습니다.",
        en: "Created early visual direction, iconography, wireframes, and core UI/UX for a North America-targeted trucking simulation game.",
      },
      thumb: "./Images/projectAT/intro_001.jpg",
      tags: ["Game UI/UX", "Concept", "Iconography", "Wireframe"],
      highlights: {
        ko: [
          "도시·해안·사막·산악·평원 배경 컨셉 시안 및 3D 리소스 전환 방향 제시",
          "북미 캐주얼 유저가 빠르게 학습할 수 있는 직관적 아이콘 세트 및 상점/맵 UI 설계",
        ],
        en: [
          "Explored multi-biome visual concepts and guided the transition into 3D asset production",
          "Designed intuitive iconography, map logistics HUD, and shop interfaces for casual Western audiences",
        ],
      },
      gallery: [
        { src: "./Images/projectAT/intro_001.jpg", caption: { ko: "Project AT 대표 화면", en: "Project AT Overview" } },
        { src: "./Images/projectAT/ui_001.jpg", caption: { ko: "야드 및 미션 인게임 UI", en: "Yard & Mission HUD" } },
        { src: "./Images/projectAT/ui_004.jpg", caption: { ko: "미국 전역 운송 맵 & 화물 관리 UI", en: "Route Map & Fleet UI" } },
        { src: "./Images/projectAT/ui_008.jpg", caption: { ko: "상점 및 트럭 센터 UI", en: "Shop & Truck Center UI" } },
      ],
    },
    {
      id: "toyparty",
      category: "game",
      badge: { ko: "HTML5 글로벌 출시", en: "HTML5 Global Launch" },
      company: "CookApps Play (쿡앱스플레이)",
      period: "2017.12 – 2018.02",
      role: { ko: "Game UI/UX Designer", en: "Game UI/UX Designer" },
      engine: "HTML5 · Instant Games Optimization · Motion",
      title: { ko: "ToyParty (Facebook Instant Games)", en: "ToyParty (Facebook Instant Games)" },
      summary: {
        ko: "3초 이내 로딩이 필수인 Facebook Instant Games(HTML5) 환경에 맞춰 ToyParty UI 리소스를 경량화·최적화하고 글로벌 런칭했습니다.",
        en: "Optimized UI assets and motion graphics for ToyParty's HTML5 Facebook Instant Games global release under strict 3-second load budgets.",
      },
      thumb: "./Images/Toyparty/100.jpg",
      tags: ["HTML5", "Optimization", "UI Motion", "Global Launch"],
      videoEmbed: "https://www.youtube.com/embed/8bwpFlkLt0c",
      highlights: {
        ko: [
          "3초 이내 다운로드·실행 제약을 만족하기 위한 UI 아키텍처 및 압축 최적화 협업",
          "미션 등장·판정 타이포그래피 UI 모션그래픽 및 글로벌 마켓 홍보 이미지·앱 아이콘 AB 테스트 제작",
        ],
        en: [
          "Collaborated on compression and lightweight UI architecture to meet 3-second instant load targets",
          "Produced UI motion graphics, horizontal store marketing art, and A/B-tested app icons",
        ],
      },
      gallery: [
        { src: "./Images/Toyparty/intro_001.jpg", caption: { ko: "ToyParty Facebook Instant Games 메인", en: "ToyParty Instant Games Main" } },
        { src: "./Images/Toyparty/100.jpg", caption: { ko: "글로벌 마켓 소개 이미지", en: "Global Store Marketing Art" } },
        { src: "./Images/Toyparty/101.jpg", caption: { ko: "세로형 퍼즐을 가로 마켓 배너로 재구성", en: "Horizontal Store Banner Composition" } },
      ],
    },
    {
      id: "historia",
      category: "game",
      badge: { ko: "양대마켓 출시 · AD 겸임", en: "Launched · AD & UI/UX" },
      company: "AFFINITY (어피니티)",
      period: "2014.12 – 2016.10",
      role: { ko: "Game UI/UX Designer (AD 겸임)", en: "Game UI/UX Designer & Art Director" },
      engine: "Unity 3D · BI · Art Direction",
      title: { ko: "HISTORIA & HISTORIA for Kakao", en: "HISTORIA & HISTORIA for Kakao" },
      summary: {
        ko: "전략 턴제 RPG '히스토리아'에 AD 겸 UX/UI 디자이너로 합류해 다국어 BI 리뉴얼, UI 전면 개편, 팀·외주 관리를 거쳐 양대 마켓에 출시했습니다.",
        en: "Joined mid-production as Art Director & Game UI/UX Designer, overhauling multi-region BI, RPG UI systems, and outsourcing pipelines through store launch.",
      },
      thumb: "./Images/HISTORIA/013.jpg",
      tags: ["Game UI/UX", "AD", "Multi-Region BI", "RPG"],
      highlights: {
        ko: [
          "한국·일본·중화권 서비스 대응 타이틀 BI 타이포그래피 리뉴얼 및 게임 아이콘 개편",
          "고대 신화 고딕·금장 컨셉 기반의 고밀도 RPG UI/UX 재설계 및 팀원·외주 리소스 관리",
        ],
        en: [
          "Redesigned title BI across Korean, Japanese, and Chinese markets with improved legibility",
          "Overhauled information-dense RPG UI systems while leading internal artists and external vendors",
        ],
      },
      gallery: [
        { src: "./Images/HISTORIA/intro_001.png", caption: { ko: "HISTORIA 타이틀 키 비주얼", en: "HISTORIA Key Visual" } },
        { src: "./Images/HISTORIA/013.jpg", caption: { ko: "타이틀 및 로비 UI", en: "Title & Lobby UI" } },
        { src: "./Images/HISTORIA/015.jpg", caption: { ko: "영웅 상세 정보 UI", en: "Hero Information Screen" } },
        { src: "./Images/HISTORIA/014.jpg", caption: { ko: "투기장(PvP) 매칭 UI", en: "Arena PvP Screen" } },
      ],
    },
    {
      id: "joycity-games",
      category: "game",
      badge: { ko: "양대마켓 출시 · Unity C#", en: "Launched · Unity C#" },
      company: "JOYCITY (조이시티)",
      period: "2013.04 – 2014.10",
      role: { ko: "Game UI/UX Designer", en: "Game UI/UX Designer" },
      engine: "Unity 3D · C# · BI · Outsourcing",
      title: { ko: "애니멀 플라이트 & 달과 그림자 for Kakao", en: "Animal Flight & Moon and Shadow" },
      summary: {
        ko: "동양화 먹과 여백 컨셉의 '달과 그림자'(다중 해상도 Unity C# 직접 구현)와 3인 팀으로 출시한 '애니멀 플라이트(쥬쥬히어로)'의 UI/UX 및 아트를 담당했습니다.",
        en: "Crafted East-Asian ink-wash UI with custom Unity C# multi-aspect scaling for 'Moon and Shadow', and led UI/art for 3-person title 'Animal Flight'.",
      },
      thumb: "./Images/MoonAndShadow/001.jpg",
      tags: ["Game UI/UX", "Unity C#", "BI", "Kakao Launch"],
      highlights: {
        ko: [
          "달과 그림자 for Kakao: 3:2·16:9 등 다양한 화면비에서 UI 왜곡을 막는 Unity C# 코드 직접 작성 및 양대 마켓 출시",
          "애니멀 플라이트(현 쥬쥬히어로): 3인 개발팀 내 기획·아트 디렉팅·BI·UI/UX·캐릭터 모션 및 외주 관리 총괄",
        ],
        en: [
          "Moon and Shadow: Wrote custom Unity C# scripts to preserve UI proportions across 3:2 and 16:9 devices",
          "Animal Flight: Led art direction, BI, UI/UX, character animations, and vendor management in a 3-person team",
        ],
      },
      gallery: [
        { src: "./Images/MoonAndShadow/001.jpg", caption: { ko: "달과 그림자 — 먹과 여백을 살린 로비 UI", en: "Moon and Shadow — Ink-Wash Lobby UI" } },
        { src: "./Images/MoonAndShadow/005.jpg", caption: { ko: "달과 그림자 — 인게임 액션 HUD", en: "Moon and Shadow — In-Game Combat HUD" } },
        { src: "./Images/AnimalFlight/intro_001.png", caption: { ko: "애니멀 플라이트 (쥬쥬히어로) 키 비주얼", en: "Animal Flight Key Visual" } },
        { src: "./Images/AnimalFlight/001.jpg", caption: { ko: "애니멀 플라이트 — 로비 및 출동 준비 UI", en: "Animal Flight — Lobby & Prep UI" } },
      ],
    },
    {
      id: "motion-archive",
      category: "indie",
      badge: { ko: "Motion Graphic · Video", en: "Motion Graphic · Video" },
      company: "JOYCITY (조이시티)",
      period: "2008.03 – 2012.12",
      role: { ko: "Motion Graphic & Web Designer", en: "Motion Graphic & Web Designer" },
      engine: "After Effects · Video Direction · Web",
      title: { ko: "룰더스카이 · 프리스타일 프로모션 영상", en: "Rule The Sky & FreeStyle Promo Reels" },
      summary: {
        ko: "실제 게임 리소스를 After Effects로 재구성해 제작한 '룰더스카이' 첫 공식 프로모션 영상과 'FreeStyle Manager' 소개 영상 등 다수의 영상·모션 작업입니다.",
        en: "Directed and animated official promotional trailers for Rule The Sky and FreeStyle Manager using After Effects and live game assets.",
      },
      thumb: "./Images/nav_rts.jpg",
      tags: ["After Effects", "Motion Graphics", "Directing", "Promo Video"],
      videoEmbed: "https://player.vimeo.com/video/103925624",
      secondaryVideoEmbed: "https://player.vimeo.com/video/103906857",
      externalLink: {
        url: "https://vimeo.com/user2259832",
        label: { ko: "Vimeo 전체 영상 아카이브 보기 ↗", en: "Open Full Vimeo Archive ↗" },
      },
      highlights: {
        ko: [
          "룰더스카이(2012): 캡처가 아닌 실제 게임 리소스를 After Effects에서 재구성해 국내외 계약용 공식 프로모션 영상 제작",
          "FreeStyle Manager(2011) & FreeStyle2(2010): 사업부 콘티 협의, 현장 촬영, 편집, 음향, 모션그래픽 전 과정 수행",
        ],
        en: [
          "Rule The Sky (2012): Built the first official promo trailer directly from game assets in After Effects for domestic & global publishing",
          "FreeStyle Manager & FreeStyle2: Handled storyboarding, shooting, editing, sound, and motion graphics",
        ],
      },
      gallery: [],
    },
  ];

  let currentFilter = "all";
  let activeProjectId = null;

  function lang() {
    return document.documentElement.getAttribute("data-lang") || "ko";
  }

  function renderGrid() {
    const grid = document.getElementById("project-grid");
    if (!grid) return;
    const l = lang();
    const list =
      currentFilter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === currentFilter);

    grid.innerHTML = list
      .map((p) => {
        const thumbHtml = p.customThumb
          ? `<div class="custom-thumb ${p.customThumb}">
               <span class="custom-thumb-badge">${p.badge[l]}</span>
               <div>
                 <div class="custom-thumb-title">${p.title[l]}</div>
                 <div class="custom-thumb-sub">${p.customThumbSub}</div>
               </div>
             </div>`
          : `<img src="${p.thumb}" alt="${p.title[l]}" loading="lazy" />
             <span class="project-badge">${p.badge[l]}</span>`;

        return `
          <article class="project-card" data-project-id="${p.id}" tabindex="0" role="button">
            <div class="project-thumb">${thumbHtml}</div>
            <div class="project-body">
              <div class="project-meta">${p.company} · ${p.period}</div>
              <h3 class="project-title">${p.title[l]}</h3>
              <p class="project-summary">${p.summary[l]}</p>
              <div class="tag-row">
                ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
              </div>
            </div>
          </article>`;
      })
      .join("");

    grid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => openModal(card.getAttribute("data-project-id"));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openModal(id) {
    const p = PROJECTS.find((item) => item.id === id);
    const backdrop = document.getElementById("project-modal");
    if (!p || !backdrop) return;
    activeProjectId = id;
    const l = lang();

    document.getElementById("modal-title").textContent = p.title[l];
    document.getElementById("modal-subtitle").textContent = `${p.company} · ${p.period}`;
    document.getElementById("modal-role").textContent = p.role[l];
    document.getElementById("modal-period").textContent = p.period;
    document.getElementById("modal-engine").textContent = p.engine;
    document.getElementById("modal-desc").textContent = p.summary[l];

    const hl = document.getElementById("modal-highlights");
    hl.innerHTML = p.highlights[l].map((item) => `<li>${item}</li>`).join("");

    const linkSlot = document.getElementById("modal-link-slot");
    if (p.externalLink) {
      const target = p.externalLink.url.startsWith("http") ? ' target="_blank" rel="noopener"' : "";
      linkSlot.innerHTML = `<a class="btn btn-primary" href="${p.externalLink.url}"${target}>${p.externalLink.label[l]}</a>`;
      linkSlot.style.marginBottom = "24px";
    } else {
      linkSlot.innerHTML = "";
      linkSlot.style.marginBottom = "0";
    }

    const gallery = document.getElementById("modal-gallery");
    const parts = [];
    if (p.videoEmbed) {
      parts.push(`<div class="video-wrap"><iframe src="${p.videoEmbed}" allowfullscreen loading="lazy"></iframe></div>`);
    }
    if (p.secondaryVideoEmbed) {
      parts.push(`<div class="video-wrap"><iframe src="${p.secondaryVideoEmbed}" allowfullscreen loading="lazy"></iframe></div>`);
    }
    p.gallery.forEach((g) => {
      parts.push(`
        <figure class="gallery-item" style="margin:0;">
          <img src="${g.src}" alt="${g.caption[l]}" loading="lazy" />
          <figcaption class="gallery-caption">${g.caption[l]}</figcaption>
        </figure>`);
    });
    gallery.innerHTML = parts.join("");

    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const backdrop = document.getElementById("project-modal");
    if (!backdrop) return;
    backdrop.classList.remove("open");
    document.getElementById("modal-gallery").innerHTML = "";
    document.body.style.overflow = "";
    activeProjectId = null;
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderGrid();

    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        currentFilter = pill.getAttribute("data-filter") || "all";
        renderGrid();
      });
    });

    const backdrop = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && activeProjectId) closeModal();
    });

    window.addEventListener("giihan:langchange", () => {
      renderGrid();
      if (activeProjectId) openModal(activeProjectId);
    });
  });
})();
