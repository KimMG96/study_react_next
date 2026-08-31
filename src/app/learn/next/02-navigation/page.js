import Link from "next/link";
import LessonPage from "@/components/LessonPage";

export default function Page() {
  return (
    <LessonPage number="N02" title="Link와 내비게이션" description="Next.js Link는 연결된 경로를 미리 준비하고 전체 문서를 새로 받지 않는 클라이언트 전환을 제공합니다." points={["내부 경로 이동에는 next/link를 사용한다.", "Link는 viewport에 들어온 정적 경로를 자동 prefetch한다.", "공유 layout은 이동해도 유지된다."]} files={["src/app/learn/next/02-navigation/page.js", "src/components/Sidebar.js"]}>
      <div className="stack"><p className="hint">아래 링크를 이동해도 왼쪽 학습 메뉴는 유지됩니다.</p><div className="button-row"><Link className="button-link" href="/learn/react/02-state">React state로 이동</Link><Link className="button-link secondary" href="/learn/next/03-server-client">다음 Next 예제로 이동</Link></div></div>
    </LessonPage>
  );
}
