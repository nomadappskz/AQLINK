"use client";
export default function EditorBlockCard({
  title, onUp, onDown, onDelete, children
}: {
  title: string;
  onUp: () => void;
  onDown: () => void;
  onDelete: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-black/5 dark:border-white/10 p-3 bg-white dark:bg-aqlink-tealSoft">
      <div className="flex items-center justify-between mb-2">
        <div className="font-medium">{title}</div>
        <div className="flex gap-2">
          <button onClick={onUp} className="px-2 py-1 rounded bg-gray-200 hover:bg-gray-300">↑</button>
          <button onClick={onDown} className="px-2 py-1 rounded bg-gray-200 hover:bg-gray-300">↓</button>
          <button onClick={onDelete} className="px-2 py-1 rounded bg-red-600 text-white hover:opacity-90">×</button>
        </div>
      </div>
      {children}
    </div>
  );
}