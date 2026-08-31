export const practicePosts = [
  { id: 1, slug: "component", title: "컴포넌트로 UI 나누기", category: "React", likes: 3 },
  { id: 2, slug: "state", title: "state는 왜 필요한가", category: "React", likes: 5 },
  { id: 3, slug: "app-router", title: "App Router의 파일 규칙", category: "Next.js", likes: 8 },
];

export async function getPracticePosts() {
  await new Promise((resolve) => setTimeout(resolve, 350));
  return practicePosts;
}

export async function getPracticePost(slug) {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return practicePosts.find((post) => post.slug === slug);
}

