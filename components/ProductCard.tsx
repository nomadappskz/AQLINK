type Product = {
  id: number;
  name: string;
  price: string;
  image: string;
  description?: string;
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="flex items-center gap-4 p-3 rounded-xl border border-black/5 dark:border-white/10 bg-white dark:bg-aqlink-tealSoft/70">
      <img
        src={product.image}
        alt={product.name}
        className="w-16 h-16 rounded-lg object-cover"
      />
      <div className="flex-1">
        <h3 className="font-semibold">{product.name}</h3>
        {product.description && (
          <p className="text-sm opacity-70">{product.description}</p>
        )}
        <p className="mt-1 text-sm font-medium">{product.price}</p>
      </div>
      <button className="px-3 py-2 rounded-lg bg-aqlink-teal text-white hover:opacity-90">
        Купить
      </button>
    </div>
  );
}