"use client";
import { useLang } from "@/app/i18n/LanguageProvider";

export default function EditorToolbar({
  onAddText, onAddButton, onAddProducts, onSave, onLang
}: {
  onAddText: () => void;
  onAddButton: () => void;
  onAddProducts: () => void;
  onSave: () => void;
  onLang: (v: "ru" | "en" | "kk") => void;
}) {
  const { t, lang, setLang } = useLang();
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button onClick={onAddText} className="px-3 py-2 rounded-lg bg-gray-200 hover:bg-gray-300">+ Text</button>
      <button onClick={onAddButton} className="px-3 py-2 rounded-lg bg-gray-200 hover:bg-gray-300">+ Button</button>
      <button onClick={onAddProducts} className="px-3 py-2 rounded-lg bg-gray-200 hover:bg-gray-300">+ Products</button>
      <button onClick={onSave} className="px-3 py-2 rounded-lg bg-aqlink-teal text-white">{t("publish")}</button>

      <div className="ml-auto flex items-center gap-2">
        <span className="text-sm opacity-70">{t("language")}:</span>
        <select
          value={lang}
          onChange={(e) => { setLang(e.target.value as any); onLang(e.target.value as any); }}
          className="px-2 py-1 rounded border border-black/10 dark:border-white/20 bg-white dark:bg-aqlink-tealSoft"
        >
          <option value="ru">RU</option>
          <option value="en">EN</option>
          <option value="kk">KZ</option>
        </select>
      </div>
    </div>
  );
}