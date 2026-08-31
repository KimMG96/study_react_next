import Link from "next/link";

export default function LessonPage({ number, title, description, points, files, children }) {
  return (
    <article className="lesson-page">
      <header className="lesson-header">
        <span className="lesson-number">{number}</span>
        <p className="eyebrow">한 페이지 · 한 기능</p>
        <h1>{title}</h1>
        <p className="lesson-description">{description}</p>
      </header>
      <section className="lesson-section">
        <h2>이번 페이지에서 볼 것</h2>
        <ul className="point-list">{points.map((point) => <li key={point}>{point}</li>)}</ul>
      </section>
      <section className="lesson-section demo-section">
        <div className="section-heading">
          <div><p className="eyebrow">직접 실행</p><h2>동작 예제</h2></div>
          <span className="live-badge">LIVE</span>
        </div>
        {children}
      </section>
      {files?.length > 0 && (
        <section className="lesson-section">
          <h2>확인할 소스</h2>
          <div className="file-list">{files.map((file) => <code key={file}>{file}</code>)}</div>
        </section>
      )}
      <footer className="lesson-footer"><Link href="/">← 전체 학습 목록으로</Link></footer>
    </article>
  );
}

