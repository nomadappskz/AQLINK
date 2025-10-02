import ThemeBackground from "@/components/theme/ThemeBackground";
import { BlocksList } from "@/components/blocks";
import { getDemoPage } from "@/data/demoPage";

export const dynamic = "force-static";

export default async function DashboardPage() {
  const page = getDemoPage("nomadapps");

  return (
    <main className="relative min-h-[100svh]">
      <ThemeBackground theme={page.theme} />

      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-semibold mb-8">Dashboard</h1>

        <div className="rounded-[28px] bg-white/70 dark:bg-white/5 border border-black/5 dark:border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.08)] backdrop-blur p-6">
          <div className="flex gap-4 items-center mb-4">
            {/* Используем avatarUrl из профиля, если он определён */}
            <img
              src={page.profile.avatarUrl || "/avatar.png"}
              alt={page.profile.name}
              width={48}
              height={48}
              className="h-12 w-12 rounded-xl object-cover"
            />
            <div>
              <div className="font-medium">{page.profile.name}</div>
              <div className="text-sm opacity-60">@{page.username}</div>
            </div>
          </div>

          {/* Выводим краткую биографию, если она задана */}
          {page.profile.bio && (
            <div className="text-[13px] opacity-70 mb-4">{page.profile.bio}</div>
          )}

          <div className="space-y-3">
            <BlocksList blocks={page.blocks} />
          </div>
        </div>
      </div>
    </main>
  );
}