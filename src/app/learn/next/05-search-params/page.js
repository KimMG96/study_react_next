import Link from "next/link";
import LessonPage from "@/components/LessonPage";
import { practicePosts } from "@/data/posts";

export default async function Page({ searchParams }) {
  const { category = "all" } = await searchParams;
  const filtered = category === "all" ? practicePosts : practicePosts.filter((post) => post.category === category);
  return (
    <LessonPage number="N05" title="검색 파라미터" description="URL의 ?category=React 값을 서버 페이지가 읽어 같은 경로에서 결과를 필터링합니다." points={["searchParams도 Next.js 16에서는 Promise다.", "필터 상태를 URL에 두면 공유와 새로고침이 가능하다.", "데이터 조회 조건이면 서버의 searchParams prop을 사용한다."]} files={["src/app/learn/next/05-search-params/page.js"]}>
      <div className="stack"><div className="filter-links"><Link href="?category=all" className={category === "all" ? "selected" : ""}>전체</Link><Link href="?category=React" className={category === "React" ? "selected" : ""}>React</Link><Link href="?category=Next.js" className={category === "Next.js" ? "selected" : ""}>Next.js</Link></div><ul className="demo-list">{filtered.map((post) => <li key={post.id}><strong>{post.title}</strong><span>{post.category}</span></li>)}</ul></div>
    </LessonPage>
  );
}
