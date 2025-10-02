import ThemeBackground from "@/components/theme/ThemeBackground";
import { BlocksList } from "@/components/blocks";
import { getDemoPage } from "@/data/demoPage";

export const dynamic = "force-static";

export default async function PreviewPage() {
  const page = getDemoPage("nomadapps");

  return (
    <main className="relative min-h-[100svh]">
      <ThemeBackground theme={page.theme} />
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="space-y-3">
          <BlocksList blocks={page.blocks} />
        </div>
      </div>
    </main>
  );
}