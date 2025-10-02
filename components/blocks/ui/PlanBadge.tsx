// Значок тарифа в блоках. Поддерживает планы free, pro, business.
export default function PlanBadge({ plan }: { plan: "free" | "pro" | "business" }) {
  const map = {
    free: "bg-gray-100 text-gray-700",
    pro: "bg-blue-100 text-blue-700",
    business: "bg-amber-100 text-amber-700",
  } as const;
  return (
    <span
      className={`text-[10px] px-2 py-1 rounded-full font-bold tracking-wide ${map[plan]}`}
    >
      {plan.toUpperCase()}
    </span>
  );
}