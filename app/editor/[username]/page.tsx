// Страница редактора визитки. Здесь пользователь видит свою визитку
// и сможет в дальнейшем добавлять/удалять блоки, настраивать тему и т.п.

import ThemeBackground from "@/components/theme/ThemeBackground";
import { getDemoPage } from "@/data/demoPage";
import { notFound } from "next/navigation";
import EditorClient from "@/components/editor/EditorClient";
import Link from "next/link";

export const dynamic = "force-static";

// В Next.js 15 параметры динамических маршрутов возвращаются асинхронно.
// Здесь мы деструктурируем params через await, чтобы избежать ошибки «params should be awaited».
export default async function EditorPage({ params }: { params: { username: string } }) {
  const { username } = await params;
  const page = getDemoPage(username);
  if (!page) {
    return notFound();
  }

  return (
    <main className="relative min-h-[100svh]">
      <ThemeBackground theme={page.theme} />
      <div className="mx-auto max-w-6xl px-4 py-12 space-y-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-semibold">Редактор визитки</h1>
          <Link
            href="/dashboard"
            className="text-sm text-aqlink-teal hover:underline"
          >
            ← Назад в Dashboard
          </Link>
        </div>
        <EditorClient page={page} />
      </div>
    </main>
  );
}