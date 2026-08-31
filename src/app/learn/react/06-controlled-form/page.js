"use client";

import { useState } from "react";
import LessonPage from "@/components/LessonPage";

export default function Page() {
  const [title, setTitle] = useState("");
  const [items, setItems] = useState([]);
  function handleSubmit(event) {
    event.preventDefault();
    const nextTitle = title.trim();
    if (!nextTitle) return;
    setItems((current) => [{ id: crypto.randomUUID(), title: nextTitle }, ...current]);
    setTitle("");
  }
  return (
    <LessonPage number="R06" title="제어 Form" description="input 값을 state가 관리하고 form의 onSubmit 한 곳에서 버튼과 Enter 등록을 함께 처리합니다." points={["value와 onChange로 입력값을 state에 연결한다.", "preventDefault로 기본 새로고침을 막는다.", "배열 state는 복사하여 새 배열로 변경한다."]} files={["src/app/learn/react/06-controlled-form/page.js"]}>
      <form className="demo-form" onSubmit={handleSubmit}><input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="학습할 기능 입력" /><button type="submit">등록</button></form>
      <ul className="simple-list">{items.map((item) => <li key={item.id}>{item.title}</li>)}</ul>
    </LessonPage>
  );
}
