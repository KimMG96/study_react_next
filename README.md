# React + Next.js 기능 학습실

`controlsDemo`처럼 기능 하나를 독립된 페이지 하나에서 실행하고 확인하는 학습 프로젝트입니다.

기존 `study_react_blog`에서 학습한 React 개념은 짧은 복습 페이지로 구성하고, Next.js App Router가 추가하는 서버 렌더링과 라우팅 기능을 이어서 학습합니다.

기존 `study_react_blog` 프로젝트와 학습 기록은 변경하지 않았으며, 이 프로젝트는 별도의 학습 저장소로 관리합니다.

## 프로젝트 환경

- JavaScript 기반
- React 19.2.8
- Next.js 16.3.3
- App Router 사용
- 기능별 학습 페이지 17개
- 페이지 공통 사이드바와 전체 학습 카탈로그 제공

## 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

## 학습 페이지

### React 복습 — 8개

| 번호 | 기능 | 핵심 내용 |
| --- | --- | --- |
| R01 | JSX와 컴포넌트 | JavaScript 값을 JSX에 표현하고 UI를 컴포넌트로 분리 |
| R02 | `useState` | 상태 변경과 재렌더링, 함수형 업데이트 |
| R03 | 이벤트 처리 | 이벤트 핸들러와 이벤트 객체 |
| R04 | 목록 렌더링 | `map`과 안정적인 `key` |
| R05 | `props` | 부모에서 자식으로 전달되는 단방향 데이터 흐름 |
| R06 | 제어 Form | 입력 state, `onSubmit`, 배열 항목 등록 |
| R07 | `useEffect`와 cleanup | 타이머 동기화와 자원 정리 |
| R08 | `useRef` | 실제 DOM 참조와 입력창 포커스 |

### Next.js 핵심 — 9개

| 번호 | 기능 | 핵심 내용 |
| --- | --- | --- |
| N01 | App Router | 폴더, `page.js`, `layout.js`와 URL의 관계 |
| N02 | Link와 내비게이션 | 클라이언트 전환, prefetch, 공유 layout |
| N03 | 서버/클라이언트 컴포넌트 | 기본 서버 컴포넌트와 `use client` 경계 |
| N04 | 동적 라우트 | `[slug]`, `params`, `generateStaticParams` |
| N05 | 검색 파라미터 | URL query string을 이용한 서버 필터링 |
| N06 | 서버 데이터 조회 | async 서버 컴포넌트에서 직접 데이터 조회 |
| N07 | Route Handler | 동일 프로젝트의 GET/POST API 작성과 호출 |
| N08 | Loading UI | `loading.js`, Suspense, 스트리밍 피드백 |
| N09 | Metadata | 페이지별 title과 description 선언 |

React 내용을 다시 확인하려면 R01부터 시작하고, 기존 React 학습 내용을 바탕으로 바로 Next.js를 시작하려면 N01부터 진행합니다.

## 구성

```text
src/
├─ app/
│  ├─ page.js                         전체 학습 카탈로그
│  ├─ learn/
│  │  ├─ layout.js                    학습 페이지 공통 메뉴
│  │  ├─ react/01-jsx/page.js          React 복습 1단계
│  │  ├─ react/02-state/page.js        React 복습 2단계
│  │  ├─ react/...                     03부터 08까지 순서대로 진행
│  │  ├─ next/01-app-router/page.js    Next.js 핵심 1단계
│  │  └─ next/...                      02부터 09까지 순서대로 진행
│  └─ api/practice/posts/route.js     Route Handler 예제
├─ components/                        공통 학습 UI
└─ data/                              학습 목록과 샘플 데이터
```

학습 라우트 폴더는 `<두 자리 순번>-<주제>` 형식을 사용합니다. 폴더명이 URL에도 그대로 반영되므로 첫 React 페이지는 `/learn/react/01-jsx`, 첫 Next.js 페이지는 `/learn/next/01-app-router`입니다.

## 학습 원칙

- 한 페이지에서는 한 가지 중심 개념만 확인합니다.
- 왼쪽 메뉴 순서대로 진행합니다.
- 먼저 설명을 읽고 예제를 직접 조작한 뒤 소스 파일을 엽니다.
- 완성 코드를 외우기보다 서버에서 실행되는 코드와 브라우저에서 실행되는 코드를 구분합니다.
- 진도는 `REACT_NEXT_STUDY.md`에 기록합니다.

## 명령어

- `npm run dev`: 개발 서버 실행
- `npm run lint`: ESLint 검사
- `npm run build`: 프로덕션 빌드
- `npm run start`: 빌드 결과 실행

JavaScript, React 19, Next.js 16 App Router 기반입니다.

## 구현 및 검증 결과

- 홈 학습 카탈로그 구현
- React와 Next.js 학습 페이지 공통 메뉴 구현
- 동적 상세 URL과 존재하지 않는 데이터의 404 처리 구현
- 학습용 GET/POST Route Handler 구현
- 요청 시점 서버 렌더링과 `loading.js` 예제 구현
- 정적 Metadata 예제 구현
- `npm run lint` 통과
- `npm run build` 통과
- 홈, React state, 동적 라우트, Loading UI 페이지 HTTP 200 확인
- GET/POST API 응답 확인

학습 페이지가 준비되어 있다는 사실은 해당 단원의 학습 완료를 의미하지 않습니다. 직접 실행하고 개념을 설명할 수 있게 된 뒤 `REACT_NEXT_STUDY.md`의 진도를 체크합니다.
