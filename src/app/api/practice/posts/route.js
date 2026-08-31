import { practicePosts } from "@/data/posts";

export async function GET() {
  return Response.json({ count: practicePosts.length, posts: practicePosts });
}

export async function POST(request) {
  const body = await request.json();
  if (!body.title?.trim()) return Response.json({ message: "title이 필요합니다." }, { status: 400 });
  return Response.json({ id: Date.now(), title: body.title.trim(), saved: false, note: "학습용 API라 메모리에 저장하지 않습니다." }, { status: 201 });
}

