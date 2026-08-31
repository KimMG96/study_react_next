import LessonPage from "@/components/LessonPage";

export default function Page() {
  return (
    <LessonPage number="N01" title="App Router" description="Next.js는 app 폴더 아래의 폴더를 URL 구간으로, page.js를 접근 가능한 화면으로 사용합니다." points={["page.js가 있는 폴더만 실제 페이지 URL이 된다.", "layout.js는 하위 페이지가 공유하는 UI다.", "현재 페이지는 /learn/next/01-app-router 구조 그대로 URL이 된다."]} files={["src/app/layout.js", "src/app/learn/layout.js", "src/app/learn/next/01-app-router/page.js"]}>
      <div className="route-tree"><code>src/app</code><code>└─ learn</code><code>&nbsp;&nbsp; ├─ layout.js</code><code>&nbsp;&nbsp; └─ next/01-app-router/page.js</code><strong>URL → /learn/next/01-app-router</strong></div>
    </LessonPage>
  );
}
