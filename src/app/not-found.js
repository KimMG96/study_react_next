import Link from "next/link";

export default function NotFound() {
  return <main className="detail-page"><p className="eyebrow">404</p><h1>학습 데이터를 찾을 수 없습니다.</h1><p>URL의 slug가 샘플 데이터에 존재하는지 확인하세요.</p><Link href="/">전체 학습 목록으로</Link></main>;
}
