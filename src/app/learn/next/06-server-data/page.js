import LessonPage from "@/components/LessonPage";
import { getPracticePosts } from "@/data/posts";

export default async function Page() {
  const posts = await getPracticePosts();
  return (
    <LessonPage number="N06" title="서버 데이터 조회" description="async 서버 컴포넌트가 데이터를 await한 뒤 완성된 HTML을 브라우저에 전달합니다." points={["서버 컴포넌트는 컴포넌트 함수에서 직접 await할 수 있다.", "DB 비밀번호 같은 서버 전용 값이 클라이언트 번들에 포함되지 않는다.", "서버 컴포넌트에서 자기 Route Handler를 다시 호출할 필요가 없다."]} files={["src/app/learn/next/06-server-data/page.js", "src/data/posts.js"]}>
      <div className="data-table"><div className="table-row table-head"><span>ID</span><span>제목</span><span>구분</span></div>{posts.map((post) => <div className="table-row" key={post.id}><span>{post.id}</span><strong>{post.title}</strong><span>{post.category}</span></div>)}</div>
    </LessonPage>
  );
}
