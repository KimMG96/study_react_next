import LessonPage from "@/components/LessonPage";

const skills = [{ id: "react", name: "React", level: "복습" }, { id: "next", name: "Next.js", level: "신규" }, { id: "js", name: "JavaScript", level: "계속" }];

export default function Page() {
  return (
    <LessonPage number="R04" title="목록 렌더링" description="배열을 map으로 JSX 목록으로 바꾸고 각 항목의 안정적인 ID를 key로 사용합니다." points={["map은 원본 배열을 JSX 배열로 변환한다.", "key는 형제 항목 사이에서 고유해야 한다.", "배열 index보다 데이터의 ID를 우선한다."]} files={["src/app/learn/react/04-list-rendering/page.js"]}>
      <ul className="demo-list">{skills.map((skill) => <li key={skill.id}><strong>{skill.name}</strong><span>{skill.level}</span></li>)}</ul>
    </LessonPage>
  );
}
