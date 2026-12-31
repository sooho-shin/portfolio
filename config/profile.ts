import { canonicalBaseUrl } from "./seo";

export const siteProfile = {
  name: "Sooho Shin",
  koreanName: "신수호",
  displayName: "Sooho",
  email: "soojoon92@gmail.com",
  role: "AI full-stack developer",
  headline: "생성형 AI 기능을 웹·앱 서비스로 만들어 출시하는 AI 풀스택 개발자",
  description:
    "로컬 LLM, AI 이미지·영상 제작, 임베딩 검색을 웹·앱 서비스로 만들고 화면부터 서버, 결제, 배포까지 직접 개발합니다.",
  siteUrl: canonicalBaseUrl,
  capabilities: [
    "Generative AI Service",
    "LLM Content Pipeline",
    "Local LLM (llama.cpp / Qwen)",
    "Embedding Search / pgvector",
    "ComfyUI",
    "NestJS / PostgreSQL",
    "React Native / Expo",
    "React / Next.js",
    "TypeScript",
    "API Integration",
    "State Modeling",
    "React Query / Zustand",
    "AI Workflow Verification",
    "AI Recommendation Flow",
    "Validation Harness",
    "Map / Location UX",
    "Game UI Logic",
    "Realtime UI",
  ],
  socials: [
    {
      label: "SoundCloud",
      href: "https://soundcloud.com/soohozzang/sets/hiphop",
      icon: "/images/ico_soundcloud.png",
    },
  ],
};

export const siteMetadata = {
  title: "신수호 | AI 풀스택 개발자 포트폴리오",
  description:
    "로컬 LLM 학습 서비스, AI 이미지 편집 서비스, 콘텐츠 자동화와 웹·앱·서버 개발 경험을 정리한 AI 풀스택 개발자 포트폴리오입니다.",
};
