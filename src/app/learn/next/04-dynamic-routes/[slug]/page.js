import Link from "next/link";
import { notFound } from "next/navigation";
import { getPracticePost, practicePosts } from "@/data/posts";

export function generateStaticParams() {
  return practicePosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPracticePost(slug);
  return { title: post ? `${post.title} 동적 라우트` : "게시글 없음" };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const post = await getPracticePost(slug);
  if (!post) notFound();
  return <article className="detail-page"><p className="eyebrow">동적 URL의 결과</p><span className="tag">{post.category}</span><h1>{post.title}</h1><p>params에서 받은 slug: <code>{slug}</code></p><p>좋아요 {post.likes}개</p><Link href="/learn/next/04-dynamic-routes">← 목록으로</Link></article>;
}
