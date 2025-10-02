type Props = {
  src: string;
  alt: string;
};

export default function Avatar({ src, alt }: Props) {
  return (
    <img
      src={src}
      alt={alt}
      className="w-24 h-24 rounded-full object-cover ring-2 ring-black/5 dark:ring-white/20"
    />
  );
}