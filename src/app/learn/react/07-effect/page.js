"use client";

import { useEffect, useState } from "react";
import LessonPage from "@/components/LessonPage";

export default function Page() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return undefined;
    const timerId = setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => clearInterval(timerId);
  }, [running]);
  return (
    <LessonPage number="R07" title="useEffect와 cleanup" description="타이머라는 외부 시스템을 렌더링 상태와 동기화하고 cleanup으로 자원을 정리합니다." points={["effect는 렌더링이 반영된 후 실행된다.", "의존성 값이 바뀌면 이전 cleanup이 먼저 실행된다.", "타이머·구독·이벤트 리스너는 정리해야 한다."]} files={["src/app/learn/react/07-effect/page.js"]}>
      <div className="counter-demo"><strong>{seconds}초</strong><div className="button-row"><button onClick={() => setRunning((value) => !value)}>{running ? "정지" : "시작"}</button><button className="secondary" onClick={() => setSeconds(0)}>초기화</button></div><p className="hint">정지를 누르면 cleanup이 interval을 제거합니다.</p></div>
    </LessonPage>
  );
}
