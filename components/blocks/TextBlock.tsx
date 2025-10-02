export default function TextBlock({ content }: { content: string }) {
  return <p className="text-base leading-relaxed opacity-90">{content}</p>;
}