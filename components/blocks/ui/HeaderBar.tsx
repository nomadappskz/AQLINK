export default function HeaderBar() {
  return (
    <header className="w-full sticky top-0 z-20 bg-white/70 dark:bg-aqlink-teal700/50 backdrop-blur border-b border-black/5 dark:border-white/10">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logotemnoe.png" alt="AQLINK" className="h-6 block dark:hidden" />
          <img src="/logowhite.png"  alt="AQLINK" className="h-6 hidden dark:block" />
        </div>
        <div className="text-[11px] tracking-wider opacity-70">Сделано в Казахстане</div>
      </div>
    </header>
  );
}