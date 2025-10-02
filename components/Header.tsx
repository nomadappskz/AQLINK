export default function Header() {
  return (
    <header className="w-full border-b border-black/5 dark:border-white/10">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Автопереключение логотипа по теме */}
        <picture>
          <source srcSet="/logo-dark.png" media="(prefers-color-scheme: dark)" />
          <img
            src="/logo-light.png"
            alt="AQLINK"
            className="h-8 w-auto select-none"
            draggable={false}
          />
        </picture>

        <span className="text-xs opacity-70">
          Разработка: NomadApps
        </span>
      </div>
    </header>
  );
}