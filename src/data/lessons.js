export const lessonTracks = [
  {
    id: "react",
    label: "React 복습",
    description: "기존 블로그 프로젝트에서 배운 핵심을 작은 예제로 다시 확인합니다.",
    lessons: [
      { slug: "01-jsx", number: "R01", title: "JSX와 컴포넌트", summary: "JS 값을 화면에 표현하고 UI를 컴포넌트로 나눕니다." },
      { slug: "02-state", number: "R02", title: "useState", summary: "상태가 바뀌면 화면이 다시 그려지는 흐름을 확인합니다." },
      { slug: "03-events", number: "R03", title: "이벤트 처리", summary: "클릭 이벤트와 이벤트 객체를 다룹니다." },
      { slug: "04-list-rendering", number: "R04", title: "목록 렌더링", summary: "map과 안정적인 key로 반복 UI를 구성합니다." },
      { slug: "05-props", number: "R05", title: "props", summary: "부모 데이터를 자식 컴포넌트로 전달합니다." },
      { slug: "06-controlled-form", number: "R06", title: "제어 Form", summary: "입력 state와 onSubmit으로 데이터를 등록합니다." },
      { slug: "07-effect", number: "R07", title: "useEffect와 cleanup", summary: "렌더링 이후 작업과 정리 시점을 관찰합니다." },
      { slug: "08-ref", number: "R08", title: "useRef", summary: "재렌더링 없이 DOM 요소를 참조합니다." },
    ],
  },
  {
    id: "next",
    label: "Next.js 핵심",
    description: "React 위에 Next.js App Router가 더하는 서버와 라우팅 기능을 학습합니다.",
    lessons: [
      { slug: "01-app-router", number: "N01", title: "App Router", summary: "폴더, page.js, layout.js가 URL과 UI가 되는 규칙입니다." },
      { slug: "02-navigation", number: "N02", title: "Link와 내비게이션", summary: "새로고침 없는 페이지 이동과 prefetch를 확인합니다." },
      { slug: "03-server-client", number: "N03", title: "서버/클라이언트 컴포넌트", summary: "기본 서버 렌더링과 use client 경계를 구분합니다." },
      { slug: "04-dynamic-routes", number: "N04", title: "동적 라우트", summary: "[slug] 폴더 하나로 여러 상세 URL을 처리합니다." },
      { slug: "05-search-params", number: "N05", title: "검색 파라미터", summary: "URL query string을 서버 페이지에서 읽고 필터링합니다." },
      { slug: "06-server-data", number: "N06", title: "서버 데이터 조회", summary: "async 서버 컴포넌트가 데이터를 가져와 HTML을 만듭니다." },
      { slug: "07-route-handlers", number: "N07", title: "Route Handler", summary: "같은 프로젝트에 GET/POST API를 만들고 호출합니다." },
      { slug: "08-loading-ui", number: "N08", title: "Loading UI", summary: "loading.js와 스트리밍으로 즉시 피드백을 제공합니다." },
      { slug: "09-metadata", number: "N09", title: "Metadata", summary: "페이지 제목과 설명을 서버에서 선언합니다." },
    ],
  },
];

export const allLessons = lessonTracks.flatMap((track) =>
  track.lessons.map((lesson) => ({
    ...lesson,
    trackId: track.id,
    trackLabel: track.label,
    href: `/learn/${track.id}/${lesson.slug}`,
  })),
);
