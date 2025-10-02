"use client";

import { useState } from "react";
import { BlocksList } from "@/components/blocks";
import type { Block } from "@/data/types";

// Определяем базовые шаблоны для различных типов блоков
const DEFAULT_BLOCKS = {
  text: { kind: "text", text: "Новый текст" } as Block,
  button: { kind: "button", title: "Новая кнопка", url: "https://" } as Block,
  products: { kind: "products", items: [] } as Block,
  services: { kind: "services", items: [] } as Block,
  portfolio: { kind: "portfolio", items: [] } as Block,
  booking: { kind: "booking" } as Block,
};

interface EditorClientProps {
  page: {
    username: string;
    profile: { name: string; bio?: string; avatarUrl?: string };
    blocks: Block[];
  };
}

/**
 * Компонент редактора визитки. Позволяет добавлять, удалять,
 * редактировать и перемещать блоки. На будущее: сохранять в базу.
 */
export default function EditorClient({ page }: EditorClientProps) {
  const [blocks, setBlocks] = useState<Block[]>(page.blocks);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Добавление блока указанного типа
  function addBlock(kind: keyof typeof DEFAULT_BLOCKS) {
    const newBlock = { ...DEFAULT_BLOCKS[kind] } as Block;
    setBlocks([...blocks, newBlock]);
    setSelectedIndex(blocks.length);
  }

  // Удаление блока
  function removeBlock(index: number) {
    setBlocks(blocks.filter((_, i) => i !== index));
    if (selectedIndex === index) setSelectedIndex(null);
  }

  // Перемещение блока вверх
  function moveUp(index: number) {
    if (index === 0) return;
    const newBlocks = [...blocks];
    [newBlocks[index - 1], newBlocks[index]] = [newBlocks[index], newBlocks[index - 1]];
    setBlocks(newBlocks);
    setSelectedIndex(index - 1);
  }

  // Перемещение блока вниз
  function moveDown(index: number) {
    if (index === blocks.length - 1) return;
    const newBlocks = [...blocks];
    [newBlocks[index + 1], newBlocks[index]] = [newBlocks[index], newBlocks[index + 1]];
    setBlocks(newBlocks);
    setSelectedIndex(index + 1);
  }

  // Обновление содержимого выбранного блока
  function updateBlock(index: number, updated: Partial<Block>) {
    setBlocks(blocks.map((b, i) => (i === index ? { ...b, ...updated } : b)));
  }

  // UI для редактирования выбранного блока
  function renderEditor(block: Block, index: number) {
    switch (block.kind) {
      case "text":
        return (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Текст
            </label>
            <textarea
              value={(block as any).text as string}
              onChange={(e) => updateBlock(index, { text: e.target.value } as any)}
              className="w-full rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 p-2 text-gray-800 dark:text-white"
              rows={3}
            />
          </div>
        );
      case "button":
        return (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Заголовок кнопки
            </label>
            <input
              type="text"
              value={(block as any).title as string}
              onChange={(e) => updateBlock(index, { title: e.target.value } as any)}
              className="w-full rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 p-2 text-gray-800 dark:text-white"
            />
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Ссылка
            </label>
            <input
              type="url"
              value={(block as any).url as string}
              onChange={(e) => updateBlock(index, { url: e.target.value } as any)}
              className="w-full rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 p-2 text-gray-800 dark:text-white"
            />
          </div>
        );
      case "products": {
        const prodBlock = block as any;
        const items = prodBlock.items as any[];
        const updateItems = (newItems: any[]) => updateBlock(index, { items: newItems } as any);
        const handleItemChange = (i: number, field: string, value: any) => {
          const updated = items.map((it, idx) => (idx === i ? { ...it, [field]: value } : it));
          updateItems(updated);
        };
        const addItem = () => {
          updateItems([...items, { title: "Новый товар", priceKzt: 0, subscriberPriceKzt: 0, image: "/avatar.png" }]);
        };
        const removeItem = (i: number) => {
          updateItems(items.filter((_, idx) => idx !== i));
        };
        return (
          <div className="space-y-4">
            {/* Название витрины (можно переименовать в \"Магазин\", \"Услуги\" и т.д.) */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Название блока
              </label>
              <input
                type="text"
                placeholder="Магазин, Услуги…"
                value={prodBlock.title || ""}
                onChange={(e) => updateBlock(index, { title: e.target.value } as any)}
                className="w-full rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 p-2 text-gray-800 dark:text-white"
              />
            </div>
            {/* Настройки подписки */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Стоимость подписки (₸)
              </label>
              <input
                type="number"
                min={0}
                value={prodBlock.subscriptionPriceKzt || 0}
                onChange={(e) => updateBlock(index, { subscriptionPriceKzt: Number(e.target.value) } as any)}
                className="w-full rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 p-2 text-gray-800 dark:text-white"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Сроки подписки (мес.) (через запятую)
              </label>
              <input
                type="text"
                placeholder="1,3,6,12"
                value={(prodBlock.subscriptionDurations || []).join(",")}
                onChange={(e) => {
                  const arr = e.target.value
                    .split(",")
                    .map((v) => parseInt(v.trim()))
                    .filter((n) => !isNaN(n));
                  updateBlock(index, { subscriptionDurations: arr } as any);
                }}
                className="w-full rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 p-2 text-gray-800 dark:text-white"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={prodBlock.private || false}
                  onChange={(e) => updateBlock(index, { private: e.target.checked } as any)}
                  className="rounded"
                />
                Витрина только для подписчиков
              </label>
            </div>
            {/* Список товаров */}
            <div className="space-y-4">
              {items.map((it, i) => (
                <div key={i} className="border rounded-lg p-3 space-y-2">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium">Товар #{i + 1}</h4>
                    <button
                      onClick={() => removeItem(i)}
                      className="text-red-600 text-xs"
                    >
                      Удалить
                    </button>
                  </div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">
                    Название
                  </label>
                  <input
                    type="text"
                    value={it.title}
                    onChange={(e) => handleItemChange(i, "title", e.target.value)}
                    className="w-full rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 p-1 text-sm text-gray-800 dark:text-white"
                  />
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mt-1">
                    Код товара (для идентификации)
                  </label>
                  <input
                    type="text"
                    value={it.code || ""}
                    onChange={(e) => handleItemChange(i, "code", e.target.value)}
                    className="w-full rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 p-1 text-sm text-gray-800 dark:text-white"
                  />
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mt-1">
                    Цена (₸)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={it.priceKzt}
                    onChange={(e) => handleItemChange(i, "priceKzt", Number(e.target.value))}
                    className="w-full rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 p-1 text-sm text-gray-800 dark:text-white"
                  />
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mt-1">
                    Цена по подписке (₸)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={it.subscriberPriceKzt ?? 0}
                    onChange={(e) => handleItemChange(i, "subscriberPriceKzt", Number(e.target.value))}
                    className="w-full rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 p-1 text-sm text-gray-800 dark:text-white"
                  />
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mt-1">
                    Ссылка на изображение
                  </label>
                  <input
                    type="text"
                    value={it.image}
                    onChange={(e) => handleItemChange(i, "image", e.target.value)}
                    className="w-full rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 p-1 text-sm text-gray-800 dark:text-white"
                  />
                </div>
              ))}
              <button
                onClick={addItem}
                className="px-4 py-2 rounded-lg bg-aqlink-teal text-white hover:bg-aqlink-tealSoft text-sm"
              >
                Добавить товар
              </button>
            </div>
          </div>
        );
      }
      default:
        // Для блока "booking" отображаем заглушку. Для остальных неизвестных блоков — общее сообщение.
        if ((block as any).kind === "booking") {
          return (
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Функция записи на услугу находится в разработке. Скоро вы сможете
              добавлять временные слоты и принимать заявки прямо через визитку.
            </p>
          );
        }
        return (
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Редактирование этого типа блоков пока не реализовано.
          </p>
        );
    }
  }

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Панель добавления блоков */}
      <aside className="md:w-60 bg-aqlink-teal/10 dark:bg-aqlink-tealSoft/20 rounded-2xl p-4 space-y-4">
        <h2 className="text-lg font-semibold text-aqlink-teal dark:text-white">
          Добавить блок
        </h2>
        <button
          onClick={() => addBlock("text")}
          className="w-full px-4 py-2 rounded-lg bg-white/70 dark:bg-white/10 text-sm font-medium text-aqlink-teal dark:text-white shadow hover:bg-white/90 dark:hover:bg-white/20 transition"
        >
          Текст
        </button>
        <button
          onClick={() => addBlock("button")}
          className="w-full px-4 py-2 rounded-lg bg-white/70 dark:bg-white/10 text-sm font-medium text-aqlink-teal dark:text-white shadow hover:bg-white/90 dark:hover:bg-white/20 transition"
        >
          Кнопка
        </button>
        <button
          onClick={() => addBlock("products")}
          className="w-full px-4 py-2 rounded-lg bg-white/70 dark:bg-white/10 text-sm font-medium text-aqlink-teal dark:text-white shadow hover:bg-white/90 dark:hover:bg-white/20 transition"
        >
          Товары
        </button>
        <button
          onClick={() => addBlock("services")}
          className="w-full px-4 py-2 rounded-lg bg-white/70 dark:bg-white/10 text-sm font-medium text-aqlink-teal dark:text-white shadow hover:bg-white/90 dark:hover:bg-white/20 transition"
        >
          Услуги
        </button>
        <button
          onClick={() => addBlock("portfolio")}
          className="w-full px-4 py-2 rounded-lg bg-white/70 dark:bg-white/10 text-sm font-medium text-aqlink-teal dark:text-white shadow hover:bg-white/90 dark:hover:bg-white/20 transition"
        >
          Портфолио
        </button>
        <button
          onClick={() => addBlock("booking")}
          className="w-full px-4 py-2 rounded-lg bg-white/70 dark:bg-white/10 text-sm font-medium text-aqlink-teal dark:text-white shadow hover:bg-white/90 dark:hover:bg-white/20 transition"
        >
          Запись
        </button>
      </aside>
      {/* Превью и редактор */}
      <div className="flex-1 space-y-6">
        {/* Превью визитки */}
        <div className="rounded-[28px] bg-white/70 dark:bg-white/5 border border-black/5 dark:border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.05)] backdrop-blur p-6">
          <div className="flex gap-4 items-center mb-4">
            <img
              src={page.profile.avatarUrl || "/avatar.png"}
              alt={page.profile.name}
              width={48}
              height={48}
              className="h-12 w-12 rounded-xl object-cover"
            />
            <div>
              <div className="font-medium text-gray-900 dark:text-white">
                {page.profile.name}
              </div>
              <div className="text-sm opacity-60 text-gray-700 dark:text-gray-300">
                @{page.username}
              </div>
            </div>
          </div>
          {page.profile.bio && (
            <div className="text-[13px] opacity-70 mb-4 text-gray-700 dark:text-gray-300">
              {page.profile.bio}
            </div>
          )}
          {/* Список блоков */}
          <div className="space-y-3">
            {blocks.map((block, index) => (
              <div
                key={index}
                className={`relative group border border-transparent rounded-xl p-2 transition ${selectedIndex === index ? "ring-2 ring-aqlink-teal" : ""}`}
              >
                {/* Кнопки управления */}
                <div className="absolute -left-6 top-1/2 -translate-y-1/2 flex flex-col space-y-1 opacity-0 group-hover:opacity-100 transition" style={{ width: "24px" }}>
                  <button
                    onClick={() => moveUp(index)}
                    className="p-1 bg-white dark:bg-white/10 rounded-md shadow text-xs"
                    title="Вверх"
                  >
                    ↑
                  </button>
                  <button
                    onClick={() => moveDown(index)}
                    className="p-1 bg-white dark:bg-white/10 rounded-md shadow text-xs"
                    title="Вниз"
                  >
                    ↓
                  </button>
                  <button
                    onClick={() => removeBlock(index)}
                    className="p-1 bg-white dark:bg-red-500 text-white rounded-md shadow text-xs"
                    title="Удалить"
                  >
                    ×
                  </button>
                </div>
                <div onClick={() => setSelectedIndex(index)}>
                  {/* Используем готовый BlocksList для рендера содержимого */}
                  <BlocksList blocks={[block]} />
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Редактор выбранного блока */}
        {selectedIndex !== null && blocks[selectedIndex] && (
          <div className="rounded-2xl p-6 bg-white/70 dark:bg-white/10 backdrop-blur border border-black/5 dark:border-white/10 shadow-md">
            <h3 className="text-lg font-semibold mb-4 text-aqlink-teal dark:text-white">
              Редактирование блока #{selectedIndex + 1}
            </h3>
            {renderEditor(blocks[selectedIndex] as Block, selectedIndex)}
          </div>
        )}
      </div>
    </div>
  );
}