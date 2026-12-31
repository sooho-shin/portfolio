import React from "react";
import type { Metadata } from "next";
import WorkWrapper from "@/components/works/WorkWrapper";
import { buildCanonicalUrl } from "@/config/seo";

export const metadata: Metadata = {
  title: "Work | 개발자 포트폴리오 프로젝트",
  description:
    "AI 콘텐츠 자동화, 임베딩 유사 검색, AI 이미지 서비스, AI-assisted workflow, 위치 기반 추천, 게임 UI 프로젝트 사례입니다.",
  alternates: {
    canonical: buildCanonicalUrl("/work"),
  },
};

const Page = () => {
  return <WorkWrapper />;
};

export default Page;
