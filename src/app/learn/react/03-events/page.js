"use client";

import { useState } from "react";
import LessonPage from "@/components/LessonPage";

export default function Page() {
  const [lastAction, setLastAction] = useState("아직 이벤트가 없습니다.");
  function handleClick(event) {
    setLastAction(`${event.currentTarget.dataset.action} 버튼을 눌렀습니다.`);
  }
  return (
    <LessonPage number="R03" title="이벤트 처리" description="JSX에 이벤트 핸들러 함수를 전달하고 이벤트 객체에서 발생 요소의 정보를 읽습니다." points={["onClick에는 함수 호출 결과가 아니라 함수를 전달한다.", "currentTarget은 핸들러가 등록된 요소다.", "사용자 행동에 따라 state를 변경한다."]} files={["src/app/learn/react/03-events/page.js"]}>
      <div className="stack"><div className="button-row"><button data-action="저장" onClick={handleClick}>저장</button><button data-action="삭제" onClick={handleClick}>삭제</button></div><output className="demo-output">{lastAction}</output></div>
    </LessonPage>
  );
}
