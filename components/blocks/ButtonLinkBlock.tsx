export default function ButtonLinkBlock({ label, href }: { label: string; href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
       className="block w-full text-center py-3 rounded-xl bg-aqlink-teal text-white font-medium hover:opacity-90">
      {label}
    </a>
  );
}