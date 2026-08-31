import "./globals.css";

export const metadata = {
  title: {
    default: "React + Next.js 기능 학습실",
    template: "%s | React + Next.js 기능 학습실",
  },
  description: "기능마다 독립된 페이지에서 React와 Next.js를 학습하는 프로젝트",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
