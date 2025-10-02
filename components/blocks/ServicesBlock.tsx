import type { ServiceItem } from "@/data/types";

export default function ServicesBlock({ items }: { items: ServiceItem[] }) {
  const fmt = (v: number) => new Intl.NumberFormat("ru-KZ").format(v) + " ₸";
  return (
    <div className="space-y-3">
      {items.map((s, i) => (
        <div key={i} className="p-4 rounded-xl border border-black/5 dark:border-white/10 bg-white dark:bg-aqlink-tealSoft">
          <div className="flex items-center justify-between gap-3">
            <div className="font-semibold">{s.title}</div>
            <div className="text-sm whitespace-nowrap">
              от {fmt(s.priceFromKzt)}{s.priceToKzt ? <> — {fmt(s.priceToKzt)}</> : null}
            </div>
          </div>
          {s.description && <div className="text-sm opacity-80 mt-1">{s.description}</div>}
          <div className="mt-3 flex justify-end">
            <a href="/pay/new" className="px-3 py-2 rounded-lg bg-aqlink-teal text-white hover:opacity-90">Заказать</a>
          </div>
        </div>
      ))}
    </div>
  );
}