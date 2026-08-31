"use client";

import { useRef, useState } from "react";
import LessonPage from "@/components/LessonPage";

export default function Page() {
  const inputRef = useRef(null);
  const [focusCount, setFocusCount] = useState(0);
  function focusInput() {
    inputRef.current?.focus();
    setFocusCount((value) => value + 1);
  }
  return (
    <LessonPage number="R08" title="useRef" description="React가 만든 실제 input DOM을 ref로 참조하고 필요할 때 focus 메서드를 호출합니다." points={["ref 값 변경 자체는 재렌더링을 만들지 않는다.", "DOM 접근은 렌더링 중이 아니라 이벤트나 effect에서 한다.", "current에 실제 DOM 요소가 연결된다."]} files={["src/app/learn/react/08-ref/page.js"]}>
      <div className="stack"><input ref={inputRef} className="standalone-input" placeholder="버튼을 누르면 여기로 포커스" /><button onClick={focusInput}>입력창 포커스</button><p className="hint">포커스 실행 횟수: {focusCount}</p></div>
    </LessonPage>
  );
}
