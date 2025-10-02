// app/u/[username]/page.tsx
import ThemeBackground from "@/components/theme/ThemeBackground";
import BlocksRenderer from "@/components/blocks";
import { getDemoPage } from "@/data/demoPage";

type Props = { params: Promise<{ username: string }> };

export default async function UserPage({ params }: Props) {
  const { username } = await params; // Next.js 15: await params
  const page = getDemoPage(username);

  return (
    <main className="relative min-h-[100svh]">
      <ThemeBackground theme={page.theme} />
      <div className="mx-auto max-w-2xl px-4 py-12">
        <header className="mb-6 flex items-center gap-4">
          <img
            src={page.profile.avatarUrl}
            alt={page.profile.name}
            width={56}
            height={56}
            className="rounded-2xl"
          />
          <div>
            <div className="text-xl font-semibold">{page.profile.name}</div>
            <div className="text-neutral-500">@{page.username}</div>
          </div>
        </header>
        <section className="space-y-3">
          <BlocksRenderer blocks={page.blocks} />
        </section>
      </div>
    </main>
  );
}