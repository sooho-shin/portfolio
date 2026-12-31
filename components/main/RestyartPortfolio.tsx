"use client";

import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import { projects } from "@/config/projects";
import { siteProfile } from "@/config/profile";

const sections = [
  { id: "about", label: "ABOUT" },
  { id: "strengths", label: "STRENGTHS" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "projects", label: "PROJECTS" },
  { id: "skills", label: "SKILLS" },
  { id: "contact", label: "CONTACT" },
] as const;

const metrics = [
  { value: "7년 차", label: "개발 경력 (총 경력 10년)" },
  { value: `${projects.length}개`, label: "이력 기반 대표 프로젝트" },
  { value: "2개", label: "2026년 하반기 App Store 출시" },
  { value: "4,700", label: "ComfyUI로 만든 코디 사진 수" },
];

const strengths = [
  {
    title: "생성형 AI를 실제 서비스로",
    body: "Gemini·Claude의 대본 생성부터 ComfyUI 이미지·영상 제작, 사람 검수, 예약 발행, 성과 분석까지 이어지는 콘텐츠 자동화를 만듭니다. LoRA도 직접 학습해 캐릭터 외형을 유지합니다.",
    tags: ["Gemini", "Claude", "ComfyUI", "LoRA"],
  },
  {
    title: "로컬 LLM과 임베딩 검색",
    body: "로컬 LLM(llama.cpp, Qwen 3.8 27B)으로 AI 튜터·주관식 채점·모의고사를 만들고, pgvector HNSW 인덱스로 유사 문제 검색을 약 10초에서 0.3초 이내로 줄였습니다.",
    tags: ["llama.cpp", "Qwen", "pgvector", "HNSW"],
  },
  {
    title: "운영까지 고려한 AI 기능",
    body: "호출 한도와 요청 횟수 제한, 실패 시 크레딧·횟수 복구, 결과 검수 절차를 AI 기능과 함께 구현합니다.",
    tags: ["Rate Limit", "Credit", "Refund", "Review"],
  },
  {
    title: "AI-assisted 개발 하네스",
    body: "Codex와 Claude Code에 프로젝트 규칙과 완료 기준을 주고 작은 단위로 개발합니다. 반복되는 실수는 규칙과 테스트에 추가합니다.",
    tags: ["Codex", "Claude Code", "Skills", "AGENTS.md"],
  },
  {
    title: "웹·앱·서버를 잇는 풀스택 구현",
    body: "TypeScript를 중심으로 웹과 iOS·Android 앱 화면부터 서버, 결제, 관리자 화면, 운영 환경까지 직접 개발합니다.",
    tags: ["React Native", "Next.js", "NestJS", "Docker"],
  },
  {
    title: "문서·디자인·API 기준 검증",
    body: "Figma, API 문서, DB schema, 요구사항 문서를 기준으로 화면과 데이터 흐름의 불일치를 찾고 회귀를 줄입니다.",
    tags: ["Figma MCP", "Schema", "QA", "Verification"],
  },
];

const experience = [
  {
    period: "2026.08 - 2026.12",
    title: "AI Pipeline & Full-stack Developer · 슈퍼몬스터",
    summary:
      "CBT몬과 포토 몬스터를 기획부터 주도해 각각 약 4주, 약 6주 만에 App Store에 출시했고, 콘텐츠 자동화 플랫폼 Persona Channels Ops를 2인으로 개발했습니다.",
    bullets: [
      "Persona Channels Ops: 9개 채널을 연동해 CBT몬 쇼츠 하루 5회와 블로그 하루 3회 자동 발행",
      "CBT몬: 로컬 LLM으로 AI 튜터·채점·모의고사를 개발하고, 약 72만 문항의 유사 문제 검색을 약 10초에서 0.3초 이내로 단축",
      "포토 몬스터: 이미지 AI 모델 4종 연결, AI 작업 크레딧 차감·실패 환불, 자동 테스트 1,700여 건과 커밋 전 검사 적용",
    ],
    tags: ["Qwen", "Gemini", "Claude", "ComfyUI", "pgvector", "NestJS", "Expo"],
  },
  {
    period: "2026.12 - 현재",
    title: "Full-stack Developer · Mapbook",
    summary:
      "책에 나오는 실제 장소를 지도에서 찾아보는 독서 서비스의 MVP를 설계하고 개발하고 있습니다.",
    bullets: [
      "AI로 본문 속 장소와 인용문을 추출하고 Google Places로 좌표를 연결하는 도서 등록 기능 구현",
      "지도 핀 클러스터링, 인용문에서 본문 바로 가기, 문장 번역 UI 개발",
      "AI가 추출한 장소·인용문을 JSON 스키마로 검증하고 AI 요청 횟수를 제한",
    ],
    tags: ["AI Extraction", "Google Maps", "Expo", "Cloudflare Workers"],
  },
  {
    period: "2026.09 - 현재",
    title: "Full-stack Developer · DIZE",
    summary:
      "실시간 날씨에 맞는 옷차림을 추천하는 서비스의 초기 버전을 구현하고 팀과 함께 개발하고 있습니다.",
    bullets: [
      "체감온도·최저기온과 선호 스타일·좋아요를 반영하는 코디 추천 로직 구현",
      "ComfyUI로 코디 사진 약 4,700장 생성, 새 사진은 MediaPipe 포즈 인식으로 불량을 걸러 다시 생성",
      "사용자가 요청하는 AI 코디는 DeepSeek와 FLUX로 만들고, 호출 한도와 실패 시 횟수 복구 처리",
      "GitHub Actions 기반 검증·빌드·Cloudflare 배포 자동화와 앱 OTA 업데이트 도입",
    ],
    tags: ["ComfyUI", "FLUX", "MediaPipe", "React Native", "Cloudflare"],
  },
  {
    period: "2026.04 - 2026.05",
    title: "AI Puzzle Product Developer · Narrow",
    summary:
      "한국어 연상 퍼즐 서비스의 일일 퍼즐, 정답 판정, 랭킹, 그룹 공유, 피드백 흐름을 Next.js와 Supabase 기반으로 구현했습니다.",
    bullets: [
      "Codex 기반 요구사항 분석, 구현, 검증, QA 수정 루프 구축",
      "로그인/비로그인 플레이, 랭킹 projection, 닉네임 흐름 안정화",
      "퍼즐 후보 검증, dry-run 저장, 계약 검증으로 운영 리스크 감소",
    ],
    tags: ["Next.js", "Supabase", "Codex", "AI Harness"],
  },
  {
    period: "2026.02 - 2026.05",
    title: "Frontend Developer · MMIS",
    summary:
      "대규모 업무 시스템의 목록·검색·입력·상세 화면을 개발하고, AI 개발·검수 절차를 만들어 누락과 불일치를 수정했습니다.",
    bullets: [
      "업무 화면 개발과 공통 컴포넌트 구조 개선",
      "Figma, 요구사항 문서, API 응답을 화면 단위로 대조하는 AI 개발·검수 절차 구축",
      "AGENTS.md, CLAUDE.md, Skills 기반 작업 규칙 정리",
    ],
    tags: ["React", "Vite", "TanStack Query", "Figma MCP"],
  },
  {
    period: "2025.10 - 2025.12",
    title: "Full-stack Product Builder · RedClick",
    summary:
      "Next.js 프론트엔드, Express 백엔드, Chrome Extension 데이터 수집을 포함한 캠페인/어드민 플랫폼 초기 구조를 구축했습니다.",
    bullets: [
      "캠페인 생성 프로세스와 관리자 대시보드 UI 보일러플레이트 구성",
      "프론트엔드, 백엔드, 확장 프로그램 사이의 책임 경계 점검",
      "AI 코드 검증과 핵심 비즈니스 로직 최적화",
    ],
    tags: ["Next.js", "Express", "Chrome Extension", "Claude Code"],
  },
  {
    period: "2025.05 - 2025.06",
    title: "Map Recommendation Developer · Location",
    summary:
      "Gemini 추천과 Google Maps/Places 데이터를 연결해 사용자가 실제 장소 후보를 탐색할 수 있는 mobile-first 위치 추천 흐름을 만들었습니다.",
    bullets: [
      "Next.js/Express 분리 모노레포 구조 설계",
      "Google Maps marker clustering과 장소 상세 흐름 구현",
      "AI 추천 결과와 실제 위치 API 데이터의 타입/의존성 검증",
    ],
    tags: ["Gemini API", "Google Maps", "TypeScript", "Docker"],
  },
  {
    period: "2024.04 - 2025.05",
    title: "웹개발 대리 · 주식회사 아이콘스",
    summary:
      "렌터카 서비스 아마존카(2025.01 - 2025.05)에서 대규모 화면 구조, REST API 연동, React Query/Zustand 기반 상태 관리, 초기 로딩 UX 개선을 다뤘습니다.",
    bullets: [
      "컴포넌트 기반 프론트엔드 아키텍처와 화면 개발",
      "REST API 응답과 화면 상태가 일관되게 이어지는 흐름 점검",
      "Suspense, Lazy Loading, ESLint, Prettier 기반 협업 품질 개선",
    ],
    tags: ["React", "React Query", "Zustand", "REST API"],
  },
  {
    period: "2023.07 - 2024.03",
    title: "Frontend Developer · 주식회사 호모루덴스",
    summary:
      "Yummy Game에서 게임 인터랙션, 서버 API 연동, 사용자 액션과 게임 진행 상태를 분리한 UI 로직을 구현했습니다.",
    bullets: [
      "게임 인터랙션과 진행 상태를 분리한 UI 로직 구성",
      "React Query와 Zustand 기반 게임 데이터 처리",
      "베팅, 캐시아웃, 게임 결과 흐름의 상태 전환 기준 점검",
    ],
    tags: ["Next.js", "React", "Game UI", "Zustand"],
  },
  {
    period: "2021.05 - 2023.06",
    title: "웹개발 대리 · 주식회사 모노버스",
    summary:
      "게임 플랫폼 zudice의 공통 UI와 실시간 게임 화면, 블록체인 서비스 entropy explorer와 fruttidino를 개발했습니다.",
    bullets: [
      "zudice (2022.05 - 2023.06): WebSocket으로 게임 상태와 결과를 실시간 반영하고, Canvas·CSS 애니메이션과 SSR로 화면 성능 개선",
      "entropy explorer: MetaMask 지갑과 스마트 컨트랙트 연동, 블록·트랜잭션 조회 화면의 필터·검색·페이징 개발",
      "fruttidino: Express API 서버, 사용자 인증, 게임 데이터 처리와 Web3.js 토큰 발행·전송 개발",
    ],
    tags: ["Next.js", "WebSocket", "Web3.js", "Express"],
  },
  {
    period: "2020.04 - 2021.05",
    title: "웹개발 대리 · 주식회사 알투온",
    summary: "Flutter 앱과 React 기반 웹 게임 화면을 개발했습니다.",
    bullets: [
      "trade now (2021.01 - 2021.03): Flutter로 Android·iOS 앱 화면을 만들고 계정·자산·거래 내역 API 연동",
      "catchcatch (2020.04 - 2020.06): React 기반 웹 게임 화면과 사용자 이벤트 처리 개발",
    ],
    tags: ["Flutter", "Dart", "GetX", "React"],
  },
  {
    period: "2019.06 - 2019.09",
    title: "웹개발 · 언라이크",
    summary: "React 화면과 관리자 페이지 개발, 웹 퍼블리싱을 맡았습니다.",
    bullets: [],
    tags: ["React", "HTML/CSS"],
  },
  {
    period: "2016.05 - 2019.05",
    title: "퍼블리싱 · 꿈과행복",
    summary: "반응형 웹 퍼블리싱과 홈페이지 템플릿 제작을 맡았습니다.",
    bullets: [],
    tags: ["HTML/CSS", "Responsive"],
  },
];

const skillGroups = [
  {
    title: "Frontend",
    tags: ["TypeScript", "React", "Next.js", "React Native", "Expo", "Flutter"],
  },
  {
    title: "State & Data",
    tags: ["React Query", "TanStack Query", "Zustand", "REST API", "WebSocket"],
  },
  {
    title: "AI / Media",
    tags: ["Qwen", "llama.cpp", "Gemini", "Claude", "ComfyUI", "LTX 2.5", "Wan2.2", "pgvector"],
  },
  {
    title: "AI Workflow",
    tags: ["Codex", "Claude Code", "Skills", "Figma MCP", "Harness Engineering"],
  },
  {
    title: "Backend / Infra",
    tags: ["Node.js", "NestJS", "PostgreSQL", "Supabase", "Cloudflare", "Docker"],
  },
  {
    title: "Certifications",
    tags: ["SQLD", "교통데이터 공모전 수상", "시각정보디자인"],
  },
];

function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  document.body.style.overflow = "";
  const top = target.getBoundingClientRect().top + window.scrollY - 96;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}

const RestyartPortfolio = () => {
  const [activeSection, setActiveSection] = useState<(typeof sections)[number]["id"]>("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const featuredProjects = useMemo(() => projects.slice(0, 8), []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id as (typeof sections)[number]["id"]);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      },
    );

    sections.forEach(section => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNav = (id: string, event?: React.MouseEvent<HTMLAnchorElement>) => {
    event?.preventDefault();
    setMenuOpen(false);
    window.setTimeout(() => {
      scrollToSection(id);
      window.history.pushState(null, "", `#${id}`);
    }, 0);
  };

  return (
    <Wrapper>
      <div className="ambient" aria-hidden="true" />
      <MobileTopbar>
        <a className="mobile-brand" href="#about" onClick={event => handleNav("about", event)}>
          신수호
        </a>
        <button
          className="mobile-menu-button"
          type="button"
          aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={menuOpen}
          aria-controls="mobile-section-navigation"
          onClick={() => setMenuOpen(open => !open)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </MobileTopbar>
      <MobileMenu id="mobile-section-navigation" $open={menuOpen}>
        {sections.map(section => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={activeSection === section.id ? "active" : ""}
            onClick={event => handleNav(section.id, event)}
          >
            <span aria-hidden="true" />
            {section.label}
          </a>
        ))}
        <a className="mobile-cta" href="#contact" onClick={event => handleNav("contact", event)}>
          <FileIcon />
          포트폴리오 문의
        </a>
      </MobileMenu>

      <div className="page-frame">
        <Sidebar>
          <div>
            <p className="eyebrow">SOFTWARE ENGINEER · AI</p>
            <h1>신수호</h1>
            <p className="latin-name">Sooho Shin</p>
            <p className="intro">
              생성형 AI 기능을 웹·앱 서비스로 만들어 출시하는 개발 7년 차(총 경력 10년) AI
              풀스택 개발자입니다.
            </p>

            <nav className="desktop-nav" aria-label="섹션 이동">
              {sections.map(section => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={activeSection === section.id ? "active" : ""}
                  onClick={event => handleNav(section.id, event)}
                >
                  <span className="line" aria-hidden="true" />
                  <span className="label">{section.label}</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="sidebar-footer">
            <a href={`mailto:${siteProfile.email}`} className="contact-link">
              <MailIcon />
              {siteProfile.email}
            </a>
            <a
              href="https://github.com/sooho-shin?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <ExternalIcon />
              GitHub repositories
            </a>
            <a className="sidebar-cta" href="#contact" onClick={event => handleNav("contact", event)}>
              <FileIcon />
              포트폴리오 문의
            </a>
          </div>
        </Sidebar>

        <MainContent>
          <section id="about" className="section about-section">
            <SectionTitle>About</SectionTitle>
            <div className="lead-copy">
              <p>
                생성형 AI 기능을 웹·앱 서비스로 만들어 출시하는 개발 7년 차(총 경력 10년) AI
                풀스택 개발자입니다. 2026년 하반기에 AI 서비스 2개를 기획부터 주도해 App
                Store에 출시했고, 화면부터 서버, 결제, 배포까지 직접 개발했습니다.
              </p>
              <p>
                CBT몬은 로컬 LLM으로 AI 튜터·채점·모의고사를 만들어 첫 커밋부터 약 4주 만에,
                포토 몬스터는 이미지 AI 모델 4종을 연결해 약 6주 만에 App Store에 출시했습니다.
                Persona Channels Ops는 대본, 이미지·영상 제작, 검수, 발행을 하나의 자동화로
                이었습니다.
              </p>
              <p>
                개발할 때는 Codex와 Claude Code에 프로젝트 규칙과 완료 기준을 주고 작은 단위로
                맡깁니다. 타입체크, 자동 테스트, 실제 화면 확인을 통과한 코드만 반영하고,
                반복되는 실수는 규칙과 테스트에 추가합니다. AI가 만든 코드도 최종 검토와 책임은
                직접 집니다.
              </p>
            </div>
            <figure className="quote-card">
              <blockquote>
                &ldquo;AI가 만든 코드를 빠르게 붙이는 것보다, 실제 서비스 기준으로 의도와
                동작을 검증하는 개발 루프를 만드는 데 집중합니다.&rdquo;
              </blockquote>
              <figcaption>AI-assisted workflow · validation harness</figcaption>
            </figure>
            <dl className="metric-grid">
              {metrics.map(metric => (
                <div key={metric.label}>
                  <dt>{metric.value}</dt>
                  <dd>{metric.label}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="strengths" className="section">
            <SectionTitle>Core Strengths</SectionTitle>
            <div className="card-grid">
              {strengths.map(strength => (
                <article className="info-card" key={strength.title}>
                  <h3>{strength.title}</h3>
                  <p>{strength.body}</p>
                  <TagList tags={strength.tags} />
                </article>
              ))}
            </div>
          </section>

          <section id="experience" className="section">
            <SectionTitle>Experience</SectionTitle>
            <ul className="timeline">
              {experience.map(item => (
                <li key={item.title} className="timeline-item">
                  <time>{item.period}</time>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                    {item.bullets.length > 0 && (
                      <ul className="bullets">
                        {item.bullets.map(bullet => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                    <TagList tags={item.tags} />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section id="projects" className="section">
            <SectionTitle>Selected Projects</SectionTitle>
            <div className="project-grid">
              {featuredProjects.map(project => (
                <Link key={project.slug} href={`/work/${project.slug}`} className="project-card">
                  <div>
                    <h3>
                      {project.title}
                      <ArrowIcon />
                    </h3>
                    <p className="company">{project.company}</p>
                    <p>{project.cardSummary}</p>
                  </div>
                  <TagList tags={project.proofPoints} />
                </Link>
              ))}
            </div>
          </section>

          <section id="skills" className="section">
            <SectionTitle>Skills & Tools</SectionTitle>
            <div className="skill-grid">
              {skillGroups.map(group => (
                <article className="info-card compact" key={group.title}>
                  <h3>{group.title}</h3>
                  <TagList tags={group.tags} />
                </article>
              ))}
            </div>
          </section>

          <section id="contact" className="section contact-section">
            <SectionTitle>Contact</SectionTitle>
            <p>
              생성형 AI 기능 개발, 웹·앱·서버 구현, AI 개발 워크플로우 정리가 필요한
              프로젝트라면 편하게 연락 주세요. 아래 버튼을 누르면 메일 앱으로 바로
              연결됩니다.
            </p>
            <a className="primary-button" href={`mailto:${siteProfile.email}`}>
              <SendIcon />
              문의 보내기
            </a>
            <footer className="page-footer">
              <p>함께 만들고 싶은 제품이 있다면 언제든 연락 주세요. {siteProfile.email}</p>
              <p>© 2026 신수호 · Built with Next.js & styled-components</p>
            </footer>
          </section>
        </MainContent>
      </div>
    </Wrapper>
  );
};

const TagList = ({ tags }: { tags: readonly string[] }) => (
  <div className="tag-list">
    {tags.map(tag => (
      <span key={tag}>{tag}</span>
    ))}
  </div>
);

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="section-title">{children}</h2>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 6h16v12H4z" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

const FileIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 3h7l4 4v14H7z" />
    <path d="M14 3v5h5" />
    <path d="M9 13h6M9 17h4" />
  </svg>
);

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 17 17 7" />
    <path d="M9 7h8v8" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

const SendIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="m22 2-7 20-4-9-9-4z" />
    <path d="M22 2 11 13" />
  </svg>
);

const Wrapper = styled.div`
  --background: #050505;
  --foreground: #fafafa;
  --card: #141414;
  --muted: #262626;
  --muted-foreground: #a3a3a3;
  --border: rgb(255 255 255 / 10%);
  --primary: #e8e8e8;
  --primary-foreground: #050505;
  min-height: 100vh;
  background: var(--background);
  color: var(--foreground);
  font-family:
    "Geist",
    "Noto Sans KR",
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;

  .ambient {
    pointer-events: none;
    position: fixed;
    inset: 0;
    background: radial-gradient(
      60rem 40rem at 70% -10%,
      rgb(48 193 178 / 8%),
      transparent
    );
  }

  .page-frame {
    position: relative;
    z-index: 1;
    width: min(1072px, calc(100% - 48px));
    margin: 0 auto;
    display: flex;
    gap: 64px;
  }

  svg {
    width: 16px;
    height: 16px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
    flex: 0 0 auto;
  }

  @media (max-width: 1023px) {
    .page-frame {
      width: min(100% - 48px, 720px);
      display: block;
    }
  }
`;

const MobileTopbar = styled.div`
  display: none;

  @media (max-width: 1023px) {
    position: sticky;
    top: 0;
    z-index: 40;
    display: flex;
    height: 68px;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid var(--border);
    background: rgb(5 5 5 / 92%);
    padding: 0 24px;
    backdrop-filter: blur(16px);

    .mobile-brand {
      color: var(--foreground);
      font-size: 16px;
      font-weight: 700;
      letter-spacing: 0;
    }

    .mobile-menu-button {
      display: inline-flex;
      width: 36px;
      height: 36px;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      gap: 5px;
      border: 1px solid var(--border);
      border-radius: 8px;
      color: var(--foreground);

      span {
        width: 16px;
        height: 1px;
        background: currentColor;
        transition: transform 180ms ease;
      }

      &[aria-expanded="true"] span:first-child {
        transform: translateY(3px) rotate(45deg);
      }

      &[aria-expanded="true"] span:last-child {
        transform: translateY(-3px) rotate(-45deg);
      }
    }
  }
`;

const MobileMenu = styled.nav<{ $open: boolean }>`
  display: none;

  @media (max-width: 1023px) {
    position: sticky;
    top: 68px;
    z-index: 35;
    display: ${props => (props.$open ? "flex" : "none")};
    flex-direction: column;
    border-bottom: 1px solid var(--border);
    background: rgb(5 5 5 / 96%);
    padding: 2px 24px 20px;
    backdrop-filter: blur(16px);

    a {
      display: flex;
      min-height: 53px;
      align-items: center;
      gap: 12px;
      border-bottom: 1px solid rgb(255 255 255 / 7%);
      color: var(--muted-foreground);
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 14px;
      letter-spacing: 0.2em;
      text-align: left;
      transition: color 180ms ease;

      span {
        width: 24px;
        height: 1px;
        background: rgb(163 163 163 / 50%);
      }

      &.active {
        color: var(--primary);

        span {
          background: var(--primary);
        }
      }
    }

    .mobile-cta {
      justify-content: center;
      min-height: 42px;
      margin-top: 16px;
      border: 1px solid rgb(232 232 232 / 40%);
      border-radius: 8px;
      background: var(--muted);
      color: var(--primary);
      font-family: inherit;
      font-size: 14px;
      letter-spacing: 0;
      font-weight: 500;
    }
  }
`;

const Sidebar = styled.header`
  position: sticky;
  top: 0;
  display: flex;
  width: 44%;
  height: 100vh;
  max-height: 100vh;
  flex-direction: column;
  justify-content: space-between;
  padding: 96px 0;

  .eyebrow {
    color: var(--muted-foreground);
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 12px;
    letter-spacing: 0.28em;
    text-transform: uppercase;
  }

  h1 {
    margin-top: 18px;
    color: var(--foreground);
    font-size: 60px;
    line-height: 1;
    font-weight: 800;
    letter-spacing: 0;
  }

  .latin-name {
    margin-top: 8px;
    color: var(--primary);
    font-family: Georgia, "Times New Roman", serif;
    font-size: 24px;
    font-style: italic;
    opacity: 0.86;
  }

  .intro {
    max-width: 420px;
    margin-top: 30px;
    color: var(--muted-foreground);
    font-size: 16px;
    line-height: 1.75;
  }

  .desktop-nav {
    display: flex;
    flex-direction: column;
    gap: 16px;
    margin-top: 52px;
  }

  .desktop-nav a {
    display: flex;
    align-items: center;
    gap: 16px;
    width: fit-content;
    color: var(--muted-foreground);

    .line {
      width: 32px;
      height: 1px;
      background: rgb(163 163 163 / 50%);
      transition:
        width 300ms ease,
        background-color 300ms ease;
    }

    .label {
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 12px;
      letter-spacing: 0.2em;
      transition: color 300ms ease;
    }

    &:hover,
    &:focus-visible,
    &.active {
      color: var(--primary);

      .line {
        width: 64px;
        background: var(--primary);
      }
    }
  }

  .sidebar-footer {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .contact-link {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    color: var(--muted-foreground);
    font-size: 14px;
    transition: color 180ms ease;

    &:hover,
    &:focus-visible {
      color: var(--primary);
    }
  }

  .sidebar-cta {
    display: inline-flex;
    width: fit-content;
    align-items: center;
    gap: 8px;
    margin-top: 18px;
    border: 1px solid rgb(232 232 232 / 40%);
    border-radius: 8px;
    background: var(--muted);
    padding: 9px 16px;
    color: var(--primary);
    font-size: 14px;
    font-weight: 500;
    transition:
      background-color 180ms ease,
      color 180ms ease;

    &:hover,
    &:focus-visible {
      background: var(--primary);
      color: var(--primary-foreground);
    }
  }

  @media (max-width: 1023px) {
    display: none;
  }
`;

const MainContent = styled.main`
  width: 56%;
  padding: 96px 0;

  .section {
    scroll-margin-top: 96px;
    padding-top: 112px;

    &:first-child {
      padding-top: 0;
    }
  }

  .about-section > .section-title {
    display: none;
  }

  .about-section .lead-copy {
    padding-top: 96px;
  }

  .section-title {
    margin-bottom: 24px;
    color: var(--primary);
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 12px;
    line-height: 16px;
    font-weight: 400;
    letter-spacing: 0.25em;
    text-transform: uppercase;
  }

  .lead-copy {
    display: flex;
    flex-direction: column;
    gap: 24px;
    color: #b8b8b8;
    font-size: 16px;
    font-weight: 400;
    line-height: 1.75;

    p:first-child::first-letter {
      font-family: Georgia, "Times New Roman", serif;
      font-size: 1.35em;
      font-style: italic;
    }
  }

  .quote-card {
    margin-top: 34px;
    border-left: 2px solid var(--primary);
    border-radius: 14px;
    background: rgb(20 20 20 / 60%);
    padding: 22px;

    blockquote {
      color: var(--primary);
      font-family: Georgia, "Times New Roman", serif;
      font-size: 20px;
      font-style: italic;
      line-height: 1.8;
    }

    figcaption {
      margin-top: 18px;
      color: var(--muted-foreground);
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 12px;
      letter-spacing: 0.08em;
    }
  }

  .metric-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1px;
    overflow: hidden;
    margin-top: 40px;
    border: 1px solid var(--border);
    border-radius: 14px;
    background: var(--border);

    div {
      min-height: 150px;
      background: var(--card);
      padding: 24px 20px;
    }

    dt {
      color: var(--foreground);
      font-size: 30px;
      line-height: 1;
      font-weight: 800;
      letter-spacing: 0;
    }

    dd {
      margin-top: 12px;
      color: var(--muted-foreground);
      font-size: 13px;
      line-height: 1.5;
    }
  }

  .card-grid,
  .project-grid,
  .skill-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }

  .info-card,
  .project-card {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 276px;
    border: 1px solid var(--border);
    border-radius: 14px;
    background: var(--card);
    padding: 24px;
    transition:
      border-color 180ms ease,
      background-color 180ms ease;

    &:hover,
    &:focus-visible,
    &:focus-within {
      border-color: rgb(232 232 232 / 40%);
    }

    h3 {
      color: var(--foreground);
      font-size: 18px;
      line-height: 1.55;
      font-weight: 700;
      letter-spacing: 0;
    }

    p {
      margin-top: 18px;
      color: var(--muted-foreground);
      font-size: 15px;
      line-height: 1.75;
    }
  }

  .compact {
    min-height: 0;
  }

  .tag-list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 24px;

    span {
      display: inline-flex;
      min-height: 27px;
      align-items: center;
      border-radius: 999px;
      background: var(--muted);
      padding: 5px 11px;
      color: var(--primary);
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 11px;
      font-weight: 700;
      line-height: 1;
      white-space: nowrap;
    }
  }

  .timeline {
    display: flex;
    flex-direction: column;
  }

  .timeline-item {
    display: grid;
    grid-template-columns: 140px 1fr;
    gap: 24px;
    border-radius: 14px;
    padding: 24px 16px;
    transition: background-color 180ms ease;

    &:hover,
    &:focus-within {
      background: var(--card);
    }

    time {
      color: var(--muted-foreground);
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 12px;
      line-height: 1.6;
    }

    h3 {
      color: var(--foreground);
      font-size: 18px;
      line-height: 1.55;
      font-weight: 700;
    }

    p,
    .bullets {
      margin-top: 14px;
      color: var(--muted-foreground);
      font-size: 15px;
      line-height: 1.75;
    }

    .bullets {
      display: flex;
      flex-direction: column;
      gap: 8px;
      list-style: disc;
      padding-left: 18px;
    }
  }

  .project-card {
    color: inherit;

    h3 {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      transition: color 180ms ease;
    }

    &:hover h3,
    &:focus-visible h3 {
      color: var(--primary);
    }

    .company {
      margin-top: 4px;
      color: #737373;
      font-size: 13px;
    }
  }

  .contact-section {
    min-height: 860px;

    > p {
      color: var(--muted-foreground);
      font-size: 17px;
      line-height: 1.8;
    }
  }

  .primary-button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: 28px;
    border-radius: 8px;
    background: var(--primary);
    padding: 13px 24px;
    color: var(--primary-foreground);
    font-size: 14px;
    font-weight: 800;
    transition: opacity 180ms ease;

    &:hover,
    &:focus-visible {
      opacity: 0.9;
    }
  }

  .page-footer {
    margin-top: 100px;
    border-top: 1px solid var(--border);
    padding-top: 34px;
    color: var(--muted-foreground);
    font-size: 13px;
    line-height: 1.8;

    p + p {
      margin-top: 12px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 12px;
    }
  }

  @media (max-width: 1023px) {
    width: 100%;
    padding: 0 0 80px;

    .section {
      scroll-margin-top: 96px;
      padding-top: 88px;
    }

    .about-section > .section-title {
      display: block;
    }

    .about-section .lead-copy {
      padding-top: 0;
    }

    .metric-grid,
    .card-grid,
    .project-grid,
    .skill-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 640px) {
    .lead-copy,
    .contact-section > p {
      font-size: 16px;
    }

    .quote-card blockquote {
      font-size: 18px;
    }

    .metric-grid,
    .card-grid,
    .project-grid,
    .skill-grid {
      grid-template-columns: 1fr;
    }

    .metric-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .timeline-item {
      grid-template-columns: 1fr;
      gap: 10px;
      padding: 16px 0;
    }

    .info-card,
    .project-card {
      min-height: auto;
    }

  }
`;

export default RestyartPortfolio;
