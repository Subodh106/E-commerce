import type { ProductType } from "@/Types/product.types";
import Image from "next/image";
import Link from "next/link";

export default function ProductCard({
  product,
}: {
  product: ProductType;
}) {
  return (
    <Link href={`/products/${product.id}`}>
    <article className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg dark:bg-slate-800">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <Image
          src={product.imageUrl}
          alt={product.productName}
          fill
          sizes="(max-width: 640px) 50vw, 33vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />

      </div>

      {/* Info */}
      <div className="p-4">
         <p className="mb-1 text-xs text-slate-500">
                {product.category?.name}
        </p>

        <h3 className="truncate text-sm font-semibold">
          {product.productName}
        </h3>

        <div className="mt-2 flex items-center">
          <span className="font-semibold">
            ${product.price.toFixed(2)}
          </span>
        </div>
      </div>
    </article>
    </Link>
  );
}