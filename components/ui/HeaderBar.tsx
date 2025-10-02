"use client";

import Link from "next/link";

export default function HeaderBar() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/50 dark:bg-black/25 border-b border-black/5 dark:border-white/10">
      <div className="mx-auto max-w-screen-xl px-4 h-12 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <img src="/logo.svg" alt="AQLINK" className="h-6 w-auto" />
          <span className="font-semibold tracking-tight hidden sm:inline">AQLINK</span>
        </Link>
        <nav className="flex items-center gap-3 text-sm">
          <Link href="/preview" className="btn-ghost">Превью</Link>
          <Link href="/dashboard" className="btn">Редактор</Link>
        </nav>
      </div>
    </header>
  );
}