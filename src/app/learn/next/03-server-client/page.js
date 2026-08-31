import LessonPage from "@/components/LessonPage";
import Counter from "./_components/Counter";

export default function Page() {
  const renderedAt = new Intl.DateTimeFormat("ko-KR", { dateStyle: "long", timeStyle: "medium" }).format(new Date());
  return (
    <LessonPage number="N03" title="서버/클라이언트 컴포넌트" description="page.js는 기본적으로 서버 컴포넌트이고, 상태와 이벤트가 필요한 작은 부분만 use client 경계 안에 둡니다." points={["서버 컴포넌트는 브라우저로 불필요한 JavaScript를 보내지 않는다.", "useState와 onClick에는 클라이언트 컴포넌트가 필요하다.", "서버가 만든 UI 안에 클라이언트 UI를 조합할 수 있다."]} files={["src/app/learn/next/03-server-client/page.js", "src/app/learn/next/03-server-client/_components/Counter.js"]}>
      <div className="split-demo"><div className="demo-card"><span className="tag">SERVER</span><strong>서버 렌더 시각</strong><p>{renderedAt}</p></div><div className="demo-card"><span className="tag accent">CLIENT</span><Counter /></div></div>
    </LessonPage>
  );
}
