export type ProjectImage = {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
  aspectRatio?: string;
};

export type Project = {
  slug: string;
  title: string;
  type: string;
  company: string;
  period: string;
  summary: string;
  cardSummary: string;
  problem: string;
  role: string[];
  stack: string[];
  proofPoints: string[];
  verification: string[];
  result: string[];
  images?: readonly ProjectImage[];
  externalUrl?: string;
  externalLabel?: string;
};

const yummygameImages = [
  {
    src: "/images/work/yummygame/1.png",
    alt: "Yummy Game game lobby and play screen",
  },
  {
    src: "/images/work/yummygame/2.png",
    alt: "Yummy Game betting interaction screen",
  },
  {
    src: "/images/work/yummygame/3.png",
    alt: "Yummy Game play result screen",
  },
] as const;

const mmisImages = [
  {
    src: "/images/work/mmis/dashboard.png",
    alt: "MMIS 대시보드 화면: 상태 카드, 달력, 작업 목록",
  },
  {
    src: "/images/work/mmis/history.png",
    alt: "MMIS 이력 조회 화면: 검색 조건과 목록 표",
  },
] as const;

const redclickImages = [
  {
    src: "/images/work/redclick/hero.png",
    alt: "RedClick landing page hero for Chinese local influencer automatic matching platform",
  },
  {
    src: "/images/work/redclick/about.png",
    alt: "RedClick introduction page explaining the service concept",
  },
  {
    src: "/images/work/redclick/influencers.png",
    alt: "RedClick partner influencer network visualization",
  },
] as const;

const amazoncarImages = [
  {
    src: "/images/work/amazoncar/list.png",
    alt: "AmazonCar vehicle list and filter screen",
  },
  {
    src: "/images/work/amazoncar/detail.png",
    alt: "AmazonCar vehicle detail and option selection screen",
  },
  {
    src: "/images/work/amazoncar/consultation.png",
    alt: "AmazonCar consultation modal screen",
  },
] as const;

const narrowImages = [
  {
    src: "/images/work/narrow/overview.png",
    alt: "Narrow Korean daily word puzzle overview with mobile puzzle screen",
  },
  {
    src: "/images/work/narrow/today.png",
    alt: "Narrow today puzzle screen with clues and answer input",
    fit: "contain",
    aspectRatio: "390 / 844",
  },
  {
    src: "/images/work/narrow/solved.png",
    alt: "Narrow solved result screen showing clue sequence and share action",
    fit: "contain",
    aspectRatio: "390 / 844",
  },
  {
    src: "/images/work/narrow/daily-ranking.png",
    alt: "Narrow daily ranking screen showing time-based puzzle leaderboard",
    fit: "contain",
    aspectRatio: "390 / 844",
  },
] as const;

const personaChannelsOpsImages = [
  {
    src: "/images/work/persona-channels-ops/content.jpg",
    alt: "Persona Channels Ops 콘텐츠 관리 화면의 발행된 글 목록",
  },
] as const;

const cbtmonImages = [
  { src: "/images/work/cbtmon/home.jpg", alt: "CBT몬 홈 화면의 시험 검색과 기출 문항 현황" },
] as const;

const photoMonsterImages = [
  { src: "/images/work/photo-monster/home.jpg", alt: "포토 몬스터 홈 화면의 사진 보정 전후 비교" },
  {
    src: "/images/work/photo-monster/ai-tools.jpg",
    alt: "포토 몬스터 AI 도구 목록 화면",
    aspectRatio: "16 / 10",
  },
] as const;

const dizeImages = [
  { src: "/images/work/dize/home.jpg", alt: "DIZE 홈 화면의 날씨별 코디 추천" },
] as const;

export const projects: Project[] = [
  {
    slug: "persona-channels-ops",
    title: "Persona Channels Ops",
    type: "AI Content Automation",
    company: "슈퍼몬스터",
    period: "2026.08 - 2026.12",
    summary:
      "자사 서비스 유입을 위한 AI 페르소나 기반 멀티채널 콘텐츠 운영 플랫폼입니다. 주제·대본 생성부터 이미지·영상 제작, 사람 검수, 발행, 성과 분석까지 하나의 파이프라인으로 연결했습니다.",
    cardSummary:
      "대본 생성, 이미지·영상 제작, 사람 검수, 예약 발행, 성과 분석을 잇는 AI 콘텐츠 자동화 파이프라인을 구축했습니다.",
    problem:
      "여러 채널에 콘텐츠를 꾸준히 발행하려면 대본, 이미지, 영상, 검수, 발행이 끊기지 않아야 하고, AI가 만든 캐릭터와 음성이 장면마다 달라지지 않도록 확인하는 절차도 필요합니다.",
    role: [
      "AI 파이프라인·풀스택 개발 (2인 개발)",
      "Threads·Instagram·YouTube·TikTok 등 9개 채널 연동",
      "Gemini·Claude 기반 구조화 콘텐츠 생성 구현",
      "ComfyUI, Krea2, Wan2.2, LTX 2.5를 연계한 이미지·쇼츠 제작 파이프라인 구성",
      "LoRA를 직접 학습해 캐릭터 외형 유지",
      "사람 검수, 예약/즉시 발행, 성과 분석 흐름 연결",
    ],
    stack: [
      "Gemini",
      "Claude",
      "ComfyUI",
      "Krea2",
      "Wan2.2",
      "LTX 2.5",
      "LoRA",
      "Next.js",
      "NestJS",
      "Prisma",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "SWR",
      "Codex",
      "Claude Code",
    ],
    proofPoints: ["LLM Pipeline", "ComfyUI", "Human Review"],
    verification: [
      "LTX 2.5 A2Vid 기반 캐릭터·음성 일관성, 무줌 구도, 립싱크 검수 절차 설계",
      "훅별 승인과 장면 연속성 검수를 거쳐 발행하도록 구성",
      "AGENTS.md와 프로젝트 Skills로 요구사항 분석, 구현, 검증, 운영 문서 동기화 절차를 표준화",
    ],
    result: [
      "주제·대본 생성에서 성과 분석까지 이어지는 콘텐츠 자동화 파이프라인 구축",
      "CBT몬 쇼츠 하루 5회와 블로그 하루 3회 자동 발행",
      "AI 생성 결과를 사람이 확인한 뒤 발행하는 운영 흐름 마련",
    ],
    images: personaChannelsOpsImages,
  },
  {
    slug: "cbtmon",
    title: "CBT몬",
    type: "AI Search & Learning Service",
    company: "슈퍼몬스터",
    period: "2026.10 - 2026.12",
    summary:
      "자격증·공무원 기출 학습 서비스를 웹과 앱으로 개발했습니다. 기획과 개발을 주도해 첫 커밋부터 약 4주 만에 App Store에 출시했습니다.",
    cardSummary:
      "로컬 LLM으로 AI 튜터·채점·모의고사를 만들고, 약 72만 문항의 유사 문제 검색을 약 10초에서 0.3초 이내로 줄였습니다.",
    problem:
      "약 72만 문항에서 비슷한 문제를 찾는 검색에 약 10초, 모의고사 생성에는 1분 넘게 걸렸습니다. 웹과 앱의 결제가 함께 들어오면서 같은 주문이 두 번 처리되지 않도록 막아야 했습니다.",
    role: [
      "기획·개발 주도, 전체 커밋의 약 93% 담당",
      "로컬 LLM(llama.cpp, Qwen 3.8 27B)으로 AI 튜터·주관식 채점·모의고사 개발",
      "기출 약 72만 문항 임베딩과 pgvector 기반 유사 문제 검색 구현",
      "카카오페이·인앱결제 연동",
      "Expo 단일 코드베이스로 웹·앱 개발",
      "Next.js 관리자 화면과 Docker 기반 운영 환경 구축",
    ],
    stack: [
      "llama.cpp",
      "Qwen 3.8 27B",
      "Embedding",
      "pgvector (HNSW)",
      "NestJS",
      "Bun",
      "PostgreSQL",
      "Docker",
      "Expo",
      "React Native",
      "Next.js",
      "TypeScript",
    ],
    proofPoints: ["Local LLM", "pgvector HNSW", "App Store"],
    verification: [
      "승인 선점과 주문 재조회로 이미 처리된 결제인지 확인",
      "결제 지급을 트랜잭션으로 묶어 중복 처리를 방지",
    ],
    result: [
      "첫 커밋부터 약 4주 만에 App Store 출시",
      "HNSW 인덱스로 유사 문제 검색을 약 10초에서 0.3초 이내로 단축",
      "모의고사 문항을 미리 만들고 완성된 문항부터 보여 주어 대기 시간 단축",
    ],
    images: cbtmonImages,
    externalUrl: "https://sj.s-mon.net",
    externalLabel: "Visit CBT몬",
  },
  {
    slug: "photo-monster",
    title: "포토 몬스터",
    type: "AI Image & Editing Service",
    company: "슈퍼몬스터",
    period: "2026.10 - 2026.12",
    summary:
      "AI 이미지 생성과 사진·영상 편집을 제공하는 서비스입니다. 기획과 개발을 주도해 약 6주 만에 App Store에 출시했고 Google Play에도 공개했습니다.",
    cardSummary:
      "이미지 AI 모델 4종을 연결한 사진 편집 서비스를 약 6주 만에 App Store에 출시했습니다.",
    problem:
      "AI 이미지 생성은 작업이 실패할 수 있어, 크레딧 차감과 환불이 어긋나면 사용자의 사용 내역을 믿을 수 없게 됩니다.",
    role: [
      "기획·개발 주도, 전체 커밋의 약 95% 담당",
      "Z-Image Turbo로 이미지 생성, Qwen Image Edit와 SAM 3로 선택·교체·배경 편집, Qwen3-VL로 상품 문구 작성",
      "ComfyUI 기반 AI 작업의 크레딧 차감과 실패 시 환불 흐름 구현",
      "토스페이·카카오페이·신용카드·인앱결제 연동",
      "관리자 결제 조회·환불 기능 구현",
    ],
    stack: [
      "Z-Image Turbo",
      "Qwen Image Edit",
      "SAM 3",
      "Qwen3-VL",
      "ComfyUI",
      "NestJS",
      "PostgreSQL",
      "Docker",
      "Expo",
      "React Native",
      "React",
      "Fabric.js",
      "TypeScript",
    ],
    proofPoints: ["AI Image", "Credit & Refund", "App Release"],
    verification: [
      "AI 작업 실패 시 크레딧이 환불되도록 처리해 사용 내역의 정합성 확보",
      "자동 테스트 1,700여 건과 커밋 전 검사로 검증하지 않은 핵심 코드가 반영되지 않게 함",
    ],
    result: ["약 6주 만에 App Store 출시", "Google Play 공개"],
    images: photoMonsterImages,
    externalUrl: "https://photo.s-mon.net",
    externalLabel: "Visit 포토 몬스터",
  },
  {
    slug: "dize",
    title: "DIZE",
    type: "AI Outfit Recommendation",
    company: "Freelance",
    period: "2026.09 - 현재",
    summary:
      "실시간 날씨에 맞는 옷차림을 추천하는 서비스입니다. 초기 버전을 구현하고 팀과 함께 개발하고 있습니다.",
    cardSummary:
      "체감온도와 취향에 맞춘 코디 추천을 만들고, ComfyUI로 코디 사진 약 4,700장을 생성했습니다.",
    problem:
      "기온만으로는 실제 옷차림을 정하기 어려워 체감온도와 취향을 함께 반영해야 하고, AI 코디 생성은 호출 한도와 실패 상황까지 다뤄야 합니다.",
    role: [
      "서비스 초기 버전 구현 및 팀 협업 개발",
      "체감온도·최저기온과 선호 스타일·좋아요를 반영하는 코디 추천 로직 구현",
      "ComfyUI로 코디 사진 약 4,700장 생성",
      "사용자가 요청하는 AI 코디는 DeepSeek와 FLUX로 만들고, 호출 한도와 실패 시 횟수 복구 처리",
      "코디 검수·방문 지표 관리자 화면 개발",
    ],
    stack: [
      "Expo",
      "React Native",
      "TypeScript",
      "ComfyUI",
      "FLUX",
      "DeepSeek",
      "MediaPipe",
      "Cloudflare Pages Functions",
      "D1",
      "GitHub Actions",
      "EAS",
    ],
    proofPoints: ["ComfyUI", "Recommendation", "CI/CD"],
    verification: [
      "새 사진은 MediaPipe 포즈 인식으로 불량을 걸러 다시 생성",
      "생성된 코디를 관리자 화면에서 검수",
      "GitHub Actions로 검증·빌드·배포 과정을 자동화",
    ],
    result: ["Cloudflare 배포 자동화", "앱 OTA 업데이트 도입"],
    images: dizeImages,
    externalUrl: "https://dize-weather.pages.dev",
    externalLabel: "Visit DIZE",
  },
  {
    slug: "mapbook",
    title: "Mapbook",
    type: "AI Reading & Map Service",
    company: "Freelance",
    period: "2026.12 - 현재",
    summary:
      "책에 나오는 실제 장소를 지도에서 찾아보는 독서 서비스의 MVP를 설계하고 개발하고 있습니다.",
    cardSummary:
      "AI로 본문 속 장소와 인용문을 추출하고 Google Places 좌표와 연결해 지도와 책을 이어 줍니다.",
    problem:
      "책 본문에서 장소와 인용문을 찾아 실제 좌표에 연결하고, 지도와 본문을 자연스럽게 오갈 수 있어야 했습니다.",
    role: [
      "AI로 본문 속 장소와 인용문을 추출하는 도서 등록 기능 구현",
      "Google Places로 추출한 장소에 좌표 연결",
      "지도 핀 클러스터링, 인용문에서 본문 바로 가기, 문장 번역 UI 개발",
      "관리자 콘텐츠 편집 기능 구현",
    ],
    stack: [
      "Expo",
      "React Native Web",
      "TypeScript",
      "Google Maps API",
      "Google Places",
      "Cloudflare Workers",
      "D1",
      "R2",
    ],
    proofPoints: ["AI Extraction", "Google Places", "Map UX"],
    verification: [
      "AI가 추출한 장소·인용문을 JSON 스키마로 검증하고 요청 횟수를 제한",
      "비공개 도서에 대한 접근 차단",
    ],
    result: ["지도와 책 본문을 연결하는 MVP 설계 및 개발"],
  },
  {
    slug: "narrow",
    title: "Narrow",
    type: "AI Puzzle Product",
    company: "Freelance",
    period: "2026.04 - 2026.05",
    summary:
      "Codex를 활용한 AI-assisted 개발 루프로 한국어 연상 퍼즐 서비스 Narrow(Pinpoint)의 일일 퍼즐, 랭킹, 그룹 공유, 연승, 피드백 흐름을 구현했습니다.",
    cardSummary:
      "한국어 연상 퍼즐의 플레이, 정답 판정, 랭킹, 그룹 공유, 운영 검증 루프를 Next.js와 Supabase로 구성했습니다.",
    problem:
      "매일 공개되는 퍼즐 서비스는 익명/로그인 플레이, 정답 판정, 시도 기록, 랭킹 projection, 운영용 퍼즐 품질 검증이 함께 맞물려야 안정적으로 운영됩니다.",
    role: [
      "Codex 기반 요구사항 분석, 구현, 검증, QA 수정 루프 구축",
      "Next.js 일일 퍼즐 UI와 결과/랭킹/로그인/닉네임 플로우 구현",
      "Supabase Auth/DB, RLS, SQL Migration 기반 백엔드 구조 정리",
      "퍼즐 후보 JSON 검증, 품질 점수화, DB 동기화, 오늘 문제 초기화 자동화",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Next.js Route Handlers",
      "Supabase",
      "PostgreSQL",
      "Supabase Auth",
      "RLS",
      "SQL Migration",
      "Codex",
      "Skills",
      "Figma MCP",
    ],
    proofPoints: ["Daily Puzzle", "Supabase Auth/DB", "AI Harness"],
    verification: [
      "퍼즐 후보 JSON 검증, 품질 점수화, 중복/alias 검사, dry-run 저장 흐름으로 운영 리스크를 낮춤",
      "Figma MCP와 앱 계약 검증 스크립트로 디자인 정합성, API 계약, 화면 구현 상태를 반복 확인",
      "TypeScript 타입체크, Next.js 빌드, 앱 계약 검증으로 로그인/비로그인 플레이와 랭킹 흐름의 회귀를 방지",
    ],
    result: [
      "로그인/비로그인 플레이, 정답 판정, 시도 기록, 랭킹 projection, 1등 메시지까지 핵심 게임 플로우를 안정화",
      "프로젝트 로컬 Skills와 AGENTS.md 기반으로 퍼즐 생성, 품질 검증, DB 동기화, QA 절차를 표준화",
    ],
    images: narrowImages,
    externalUrl: "https://pinpoint-seven.vercel.app/",
    externalLabel: "Visit Narrow",
  },
  {
    slug: "mmis-ai-harness",
    title: "MMIS",
    type: "AI-Assisted Enterprise Development",
    company: "Freelance",
    period: "2026.02 - 2026.05",
    summary:
      "대규모 업무 시스템의 목록·검색·입력·상세 화면을 개발했습니다. Codex와 Claude Code로 Figma, 요구사항 문서, API 응답을 화면 단위로 대조하는 개발·검수 절차를 만들었습니다.",
    cardSummary:
      "대규모 업무 시스템의 화면을 개발하고, AI 개발·검수 절차로 누락과 불일치를 수정했습니다.",
    problem:
      "복수 업무 도메인의 화면과 API가 함께 움직이는 업무 시스템에서는 AI가 생성한 코드를 그대로 수용하면 기능 누락이나 구조 불일치가 발생하기 쉽습니다.",
    role: [
      "프론트엔드 화면 개발과 공통 컴포넌트 구조 개선",
      "Codex/Claude Code 기반 반복 개발 루프 구축",
      "AGENTS.md, CLAUDE.md, 프로젝트 로컬 Skills 작업 규칙 정리",
      "Figma, 요구사항 문서, API 응답을 화면 단위로 대조해 누락과 불일치 수정",
      "React/Vite/TypeScript 화면 구조와 컴포넌트 패턴 정리",
    ],
    stack: [
      "React",
      "Vite",
      "TypeScript",
      "SCSS Modules",
      "Zustand",
      "TanStack Query",
      "Codex",
      "Claude Code",
      "Figma MCP",
    ],
    proofPoints: ["AI Harness", "Figma QA", "API Verification"],
    verification: [
      "요구사항 문서, Figma, API 응답을 기준으로 화면의 기능 누락과 불일치를 확인",
      "AI가 생성한 코드의 의도와 영향 범위를 빌드/테스트 실행과 코드 탐색으로 재검증",
      "페이지 단위 QA 수정, 재검증, Human QA Guide 생성 흐름을 작업 규칙으로 표준화",
    ],
    result: [
      "AI를 단순 코드 생성 도구가 아니라 개발 하네스로 활용하는 반복 작업 체계를 정리",
      "화면 구현과 API 응답 확인을 같은 루프 안에서 다루도록 작업 기준을 구체화",
    ],
    images: mmisImages,
  },
  {
    slug: "redclick",
    title: "RedClick",
    type: "Full-Stack Product Architecture",
    company: "Freelance",
    period: "2025.10 - 2025.12",
    summary:
      "Next.js 프론트엔드, Express 백엔드, Chrome Extension 데이터 수집까지 포함하는 플랫폼 초기 구조와 캠페인/어드민 UI 흐름을 구축했습니다.",
    cardSummary:
      "Next.js, Express, Chrome Extension을 포함한 캠페인/어드민 플랫폼 구조를 AI 검증 루프와 함께 정리했습니다.",
    problem:
      "캠페인 생성, 관리자 대시보드, 유저 매칭 UI, 데이터 수집 흐름이 함께 맞물리면 초기 구조와 상태 관리가 빠르게 복잡해집니다.",
    role: [
      "Next.js App Router 기반 프론트엔드 구조 설계",
      "Express REST API와 Chrome Extension 수집 흐름을 포함한 초기 아키텍처 구축",
      "어드민/캠페인 시스템 UI 고도화",
      "AI 코드 검증과 핵심 비즈니스 로직 최적화",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "REST API",
      "Chrome Extension",
      "Claude Code",
      "Figma",
    ],
    proofPoints: ["Campaign Admin", "Chrome Extension", "AI Verification"],
    verification: [
      "AI가 만든 보일러플레이트를 실제 캠페인 생성 단계와 관리자 화면 흐름에 맞춰 검토",
      "복잡한 전역 상태 관리와 실시간 데이터 동기화 병목을 중심으로 구조를 점검",
      "프론트엔드, 백엔드, 확장 프로그램 사이의 책임 경계를 확인",
    ],
    result: [
      "복잡한 플랫폼 초기 구조를 빠르게 세우고, 이후 상태 관리와 데이터 동기화 병목 개선에 집중할 기반을 마련",
      "AI-assisted development를 실제 제품 구조 설계와 검증 과정에 적용",
    ],
    images: redclickImages,
    externalUrl: "https://redclick.net/",
    externalLabel: "Visit RedClick",
  },
  {
    slug: "location",
    title: "Location",
    type: "AI Recommendation Service",
    company: "Freelance",
    period: "2025.05 - 2025.06",
    summary:
      "Next.js와 Express를 분리한 모노레포 구조에서 Gemini 추천과 Google Maps/Places 기반 실제 장소 데이터를 연결한 위치 기반 추천 서비스입니다.",
    cardSummary:
      "Gemini 추천을 실제 위치 API, 지도 UI, 타입 검증과 연결해 사용 가능한 장소 추천 흐름으로 정리했습니다.",
    problem:
      "AI 추천 결과가 실제 장소 정보와 동떨어지면 사용자가 바로 활용하기 어렵기 때문에, 추천 데이터와 지도/장소 상세 정보의 정합성을 함께 확인해야 했습니다.",
    role: [
      "Next.js/Express 모노레포 구조 설계",
      "Gemini API와 위치 API 기반 추천 데이터 흐름 구성",
      "Google Maps 기반 mobile-first 지도 UI 설계",
      "TypeScript 타입 하드닝과 컴포넌트 의존성 구조 검증",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Express",
      "Gemini API",
      "Google Maps API",
      "Google Places API",
      "Docker",
      "Vercel",
      "GitHub Actions",
    ],
    proofPoints: ["AI Recommendation", "Maps API", "Type Hardening"],
    verification: [
      "AI 추천 결과가 실제 장소 후보와 연결되는지 확인",
      "지도 마커, 상세 정보, 거리 기반 클러스터링이 mobile-first UI에서 자연스럽게 동작하는지 점검",
      "AI가 생성한 코드의 타입 안정성과 컴포넌트 의존성 구조를 재검토",
    ],
    result: [
      "AI 추천을 실제 위치 데이터와 지도 UI에 연결한 서비스 흐름을 구성",
      "프론트엔드와 백엔드를 분리한 TypeScript 모노레포 구조를 정리",
    ],
  },
  {
    slug: "amazoncar",
    title: "AmazonCar",
    type: "Service Frontend",
    company: "Icons",
    period: "2025.01 - 2025.05",
    summary:
      "대규모 렌트/리스 서비스 구조를 고려해 React, TypeScript, React Query, Zustand 기반 화면과 상태 흐름을 구현했습니다.",
    cardSummary:
      "실무 렌트/리스 서비스에서 화면 구조, REST API 연동, 전역 상태 관리, 로딩 성능 개선을 다뤘습니다.",
    problem:
      "렌트/리스 서비스는 신청, 조회, 상세 정보, 서버 데이터 상태가 복합적으로 연결되어 화면 구조와 API 흐름이 쉽게 엉킬 수 있습니다.",
    role: [
      "컴포넌트 기반 프론트엔드 아키텍처 설계 및 화면 개발",
      "REST API 연동을 통한 실시간 데이터 처리",
      "React Query와 Zustand 기반 글로벌 상태 관리 설계",
      "Suspense, Lazy Loading 기반 초기 로딩 UX 개선",
    ],
    stack: [
      "React",
      "TypeScript",
      "React Query",
      "Zustand",
      "REST API",
      "Node.js",
      "Figma",
      "ESLint",
      "Prettier",
    ],
    proofPoints: ["Service Frontend", "API State", "Performance"],
    verification: [
      "REST API 응답과 화면 상태가 일관되게 이어지는지 확인",
      "React Query 서버 상태와 Zustand 클라이언트 상태의 책임을 분리",
      "Suspense와 Lazy Loading 적용 후 초기 로딩 흐름과 사용자 경험을 점검",
    ],
    result: [
      "대규모 서비스 화면을 컴포넌트 단위로 정리하고 데이터 흐름을 유지보수 가능한 구조로 구성",
      "코드 컨벤션과 협업 기준을 정리해 팀 개발 환경의 일관성을 높임",
    ],
    images: amazoncarImages,
    externalUrl: "https://www.amazoncar.co.kr/",
    externalLabel: "Visit AmazonCar",
  },
  {
    slug: "yummygame",
    title: "Yummy Game",
    type: "Game UI Logic",
    company: "Homoludens",
    period: "2023.07 - 2024.03",
    summary:
      "게임 인터랙션과 서버 API 연동을 다루며 사용자 액션 상태와 게임 진행 상태를 분리한 프론트엔드 UI 로직을 구현했습니다.",
    cardSummary:
      "베팅, 캐시아웃, 게임 진행 상태를 분리해 실시간 게임 UI가 안정적으로 반응하도록 구성했습니다.",
    problem:
      "게임 UI는 사용자의 직접 액션과 서버/게임 루프의 진행 상태가 동시에 바뀌기 때문에 상태 기준이 섞이면 UI 로직이 쉽게 불안정해집니다.",
    role: [
      "프론트엔드 아키텍처 설계 및 화면 개발",
      "게임 인터랙션 및 UI 로직 구현",
      "서버 API 연동 및 게임 데이터 처리",
      "사용자 액션 상태와 게임 진행 상태 분리",
    ],
    stack: [
      "Node.js",
      "Next.js",
      "React",
      "React Query",
      "Zustand",
      "Game UI",
    ],
    proofPoints: ["Game State", "Realtime UI", "API Integration"],
    verification: [
      "`playing` 상태와 `gameState`를 분리해 사용자 액션과 게임 루프를 따로 확인",
      "베팅, 캐시아웃, 오토벳 흐름에서 상태 전환 조건이 섞이지 않는지 점검",
      "서버 API와 게임 데이터가 UI 상태에 반영되는 흐름을 확인",
    ],
    result: [
      "게임 인터랙션을 명시적인 상태 기준으로 정리",
      "사용자 직접 액션과 자동 진행 흐름을 같은 UI 안에서 구분해 처리",
    ],
    images: yummygameImages,
  },
  {
    slug: "zudice",
    title: "Zudice",
    type: "Realtime Game Platform",
    company: "Monoverse",
    period: "2022.05 - 2023.06",
    summary:
      "온라인 카지노 플랫폼 특성을 고려해 재사용 가능한 UI 컴포넌트, 실시간 게임 데이터, WebSocket 상태 반영, 성능 개선을 다뤘습니다.",
    cardSummary:
      "Next.js 기반 게임 플랫폼에서 실시간 상태, WebSocket, 캐싱, 성능 최적화 경험을 쌓았습니다.",
    problem:
      "대규모 게임 플랫폼은 반복되는 게임 UI와 실시간 보상/진행 상태가 많아 컴포넌트 재사용성과 데이터 동기화 기준이 중요합니다.",
    role: [
      "컴포넌트 기반 UI 아키텍처 설계",
      "실시간 애니메이션 및 인터랙션 로직 구현",
      "REST API와 WebSocket 기반 게임 데이터 처리",
      "React Query/Zustand 기반 데이터와 세션 상태 관리",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "React Query",
      "Zustand",
      "Node.js",
      "REST API",
      "WebSocket",
      "CI/CD",
    ],
    proofPoints: ["WebSocket", "Reusable UI", "Performance"],
    verification: [
      "게임 진행 상태와 보상 결과가 실시간으로 UI에 반영되는지 확인",
      "React Query 캐싱과 Zustand 세션 상태가 역할을 침범하지 않는지 점검",
      "Canvas/CSS 애니메이션과 SSR 초기 로딩 성능을 함께 확인",
    ],
    result: [
      "재사용 가능한 UI 컴포넌트 기반으로 신규 게임 개발 속도와 유지보수성을 개선",
      "실시간 게임 데이터 처리와 초기 로딩 경험 개선에 기여",
    ],
  },
];

export const featuredProject = projects[0];

export function getProject(slug: string) {
  return projects.find(project => project.slug === slug);
}
