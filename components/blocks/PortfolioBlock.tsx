import type { PortfolioItem } from "@/data/types";

const sizeClass = (s?: "s" | "m" | "l") =>
  s === "l" ? "col-span-2 row-span-2 h-56"
  : s === "m" ? "col-span-2 h-40"
  : "h-32";

export default function PortfolioBlock({ items }: { items: PortfolioItem[] }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {items.map((it, i) => {
        const Tile = (
          <div className={`relative rounded-2xl overflow-hidden group ${sizeClass(it.size)} bg-white dark:bg-aqlink-tealSoft`}>
            <img src={it.image} alt={it.title} className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition"/>
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition"/>
            <div className="absolute bottom-2 left-2 right-2 text-white drop-shadow">
              <div className="font-semibold">{it.title}</div>
              {it.subtitle && <div className="text-xs opacity-90">{it.subtitle}</div>}
            </div>
          </div>
        );
        return it.href ? (
          <a key={i} href={it.href} target="_blank" rel="noopener noreferrer">{Tile}</a>
        ) : <div key={i}>{Tile}</div>;
      })}
    </div>
  );
}