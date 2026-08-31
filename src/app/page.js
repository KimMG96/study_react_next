import Link from "next/link";
import { lessonTracks } from "@/data/lessons";

export default function Home() {
  const lessonCount = lessonTracks.reduce((total, track) => total + track.lessons.length, 0);
  return (
    <main className="home-page">
      <section className="hero">
        <p className="eyebrow">React + Next.js Study Catalog</p>
        <h1>기능 하나를<br /><span>페이지 하나로</span> 배웁니다.</h1>
        <p className="hero-copy">
          기존 React 블로그에서 배운 내용을 복습하고, 같은 React 지식을 Next.js App Router의
          서버 렌더링과 파일 기반 라우팅으로 확장합니다.
        </p>
        <div className="hero-stats">
          <div><strong>{lessonCount}</strong><span>독립 학습 페이지</span></div>
          <div><strong>2</strong><span>React · Next.js 트랙</span></div>
          <div><strong>JS</strong><span>JavaScript 기반</span></div>
        </div>
      </section>
      <section className="catalog">
        {lessonTracks.map((track) => (
          <div className="track" key={track.id}>
            <div className="track-heading">
              <div><p className="eyebrow">{track.id}</p><h2>{track.label}</h2></div>
              <p>{track.description}</p>
            </div>
            <div className="lesson-grid">
              {track.lessons.map((lesson) => (
                <Link className="lesson-card" href={`/learn/${track.id}/${lesson.slug}`} key={lesson.slug}>
                  <span className="card-number">{lesson.number}</span>
                  <h3>{lesson.title}</h3>
                  <p>{lesson.summary}</p>
                  <span className="card-link">예제 열기 →</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
