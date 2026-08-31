import Sidebar from "@/components/Sidebar";

export default function LearnLayout({ children }) {
  return <div className="study-shell"><Sidebar /><main className="study-content">{children}</main></div>;
}
