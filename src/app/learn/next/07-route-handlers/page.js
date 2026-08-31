import LessonPage from "@/components/LessonPage";
import ApiDemo from "./_components/ApiDemo";

export default function Page() {
  return (
    <LessonPage number="N07" title="Route Handler" description="app/api 내부 route.js에 표준 Request/Response API로 간단한 백엔드 엔드포인트를 만듭니다." points={["HTTP 메서드 이름으로 GET, POST 함수를 export한다.", "page.js와 route.js는 같은 URL 구간에 함께 둘 수 없다.", "클라이언트 컴포넌트에서 fetch로 호출할 수 있다."]} files={["src/app/api/practice/posts/route.js", "src/app/learn/next/07-route-handlers/_components/ApiDemo.js"]}>
      <ApiDemo />
    </LessonPage>
  );
}
