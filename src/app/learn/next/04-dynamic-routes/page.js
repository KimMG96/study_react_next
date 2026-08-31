import Link from "next/link";
import LessonPage from "@/components/LessonPage";
import { practicePosts } from "@/data/posts";

export default function Page() {
  return (
    <LessonPage number="N04" title="동적 라우트" description="[slug]라는 동적 폴더 하나가 데이터의 slug에 따라 여러 상세 페이지를 렌더링합니다." points={["대괄호 폴더가 URL 값을 params로 받는다.", "Next.js 16의 params는 Promise이므로 await한다.", "존재하지 않는 데이터는 notFound로 처리한다."]} files={["src/app/learn/next/04-dynamic-routes/page.js", "src/app/learn/next/04-dynamic-routes/[slug]/page.js"]}>
      <div className="link-list">{practicePosts.map((post) => <Link key={post.slug} href={`/learn/next/04-dynamic-routes/${post.slug}`}><span>{post.category}</span><strong>{post.title}</strong><code>/04-dynamic-routes/{post.slug}</code></Link>)}</div>
    </LessonPage>
  );
}
