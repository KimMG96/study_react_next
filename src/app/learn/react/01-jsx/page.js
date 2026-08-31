import LessonPage from "@/components/LessonPage";

function ProfileCard({ name, role }) {
  return <div className="demo-card"><strong>{name}</strong><span>{role}</span></div>;
}

export default function Page() {
  const learner = { name: "React 학습자", role: "Frontend Developer" };
  return (
    <LessonPage number="R01" title="JSX와 컴포넌트" description="JavaScript 데이터가 JSX를 거쳐 화면 요소가 되고, 컴포넌트가 UI의 책임을 나누는 과정을 복습합니다." points={["중괄호로 JavaScript 값을 표현한다.", "컴포넌트 이름은 대문자로 시작한다.", "컴포넌트는 재사용 가능한 UI 단위다."]} files={["src/app/learn/react/01-jsx/page.js"]}>
      <ProfileCard name={learner.name} role={learner.role} />
    </LessonPage>
  );
}
