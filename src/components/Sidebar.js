"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { lessonTracks } from "@/data/lessons";

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="sidebar">
      <Link href="/" className="brand">
        <span className="brand-mark">R+N</span>
        <span><strong>기능 학습실</strong><small>React + Next.js</small></span>
      </Link>
      <nav aria-label="학습 페이지">
        {lessonTracks.map((track) => (
          <div className="nav-group" key={track.id}>
            <p>{track.label}</p>
            {track.lessons.map((lesson) => {
              const href = `/learn/${track.id}/${lesson.slug}`;
              const active = pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link className={active ? "nav-link active" : "nav-link"} href={href} key={lesson.slug}>
                  <span>{lesson.number}</span>{lesson.title}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
}

