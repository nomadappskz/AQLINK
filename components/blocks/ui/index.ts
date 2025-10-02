// Баррель для UI‑компонентов.
// Позволяет импортировать FooterBrand, HeaderBar и PlanBadge из '@/components/ui'.

// Переадресовываем эти экспорты на компоненты из `components/ui`. Это избавляет от
// дублирования кода и упрощает импорты. Теперь FooterBrand, HeaderBar и PlanBadge
// живут в каталоге `components/ui`, а не в этой папке.
export { default as FooterBrand } from "../../ui/FooterBrand";
export { default as HeaderBar } from "../../ui/HeaderBar";
export { default as PlanBadge } from "../../ui/PlanBadge";