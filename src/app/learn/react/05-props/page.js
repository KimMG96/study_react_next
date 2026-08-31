import LessonPage from "@/components/LessonPage";

function SkillCard({ title, description, children }) {
  return <div className="demo-card"><strong>{title}</strong><p>{description}</p>{children}</div>;
}

export default function Page() {
  return (
    <LessonPage number="R05" title="props" description="부모 컴포넌트가 자식 컴포넌트에 데이터를 전달하는 React의 단방향 데이터 흐름을 확인합니다." points={["props는 부모가 전달하고 자식이 읽는다.", "자식은 전달받은 props를 직접 변경하지 않는다.", "children도 특별한 props다."]} files={["src/app/learn/react/05-props/page.js"]}>
      <SkillCard title="서버 컴포넌트" description="Next.js 페이지의 기본 컴포넌트입니다."><span className="tag">children으로 전달됨</span></SkillCard>
    </LessonPage>
  );
}
