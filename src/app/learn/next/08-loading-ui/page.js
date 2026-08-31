import { connection } from "next/server";
import LessonPage from "@/components/LessonPage";

export default async function Page() {
  await connection();
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return (
    <LessonPage number="N08" title="Loading UI" description="요청 시점 서버 작업이 느릴 때 loading.js가 즉시 대체 UI를 보여주고 완료 후 실제 페이지로 교체됩니다." points={["loading.js는 해당 route segment를 Suspense로 감싼다.", "공유 layout과 메뉴는 로딩 중에도 계속 사용할 수 있다.", "새로 체감하려면 다른 페이지로 이동했다가 다시 들어온다."]} files={["src/app/learn/next/08-loading-ui/loading.js", "src/app/learn/next/08-loading-ui/page.js"]}>
      <div className="success-card"><strong>데이터 준비 완료</strong><p>1.5초의 서버 작업 후 이 콘텐츠로 교체됐습니다.</p></div>
    </LessonPage>
  );
}
