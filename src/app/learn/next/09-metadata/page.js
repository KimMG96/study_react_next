import LessonPage from "@/components/LessonPage";

export const metadata = { title: "Metadata 학습", description: "Next.js 정적 metadata 객체를 확인하는 학습 페이지" };

export default function Page() {
  return (
    <LessonPage number="N09" title="Metadata" description="서버 컴포넌트가 metadata 객체를 export하면 Next.js가 title과 meta 태그를 자동 생성합니다." points={["metadata export는 서버 컴포넌트에서만 지원한다.", "중첩된 metadata는 상위 layout 값과 합쳐진다.", "브라우저 탭과 개발자 도구의 head를 확인한다."]} files={["src/app/layout.js", "src/app/learn/next/09-metadata/page.js"]}>
      <div className="metadata-preview"><span>&lt;title&gt;</span><strong>Metadata 학습 | React + Next.js 기능 학습실</strong><span>&lt;/title&gt;</span></div>
    </LessonPage>
  );
}
