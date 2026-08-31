"use client";

import { useState } from "react";
import LessonPage from "@/components/LessonPage";

export default function Page() {
  const [count, setCount] = useState(0);
  return (
    <LessonPage number="R02" title="useState" description="일반 변수와 달리 state 변경은 React에 다시 렌더링해야 한다고 알려줍니다." points={["현재 값과 변경 함수를 한 쌍으로 받는다.", "이전 값 기반 변경에는 함수형 업데이트를 쓴다.", "화면에 영향을 주는 값은 state로 관리한다."]} files={["src/app/learn/react/02-state/page.js"]}>
      <div className="counter-demo">
        <strong>{count}</strong>
        <div className="button-row">
          <button onClick={() => setCount((value) => value - 1)}>− 1</button>
          <button onClick={() => setCount((value) => value + 1)}>+ 1</button>
          <button className="secondary" onClick={() => setCount(0)}>초기화</button></div>
      </div>
    </LessonPage>
  );
}
