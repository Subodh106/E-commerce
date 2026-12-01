"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCreateCart } from "@/hooks/query-hooks/cart/use-create- cart";
import type { ProductType } from "@/Types/product.types";

const FeaturedProductCard = ({ product }: { product: ProductType }) => {
  const { mutate: addToCart, isPending } = useCreateCart();
  return (
    <article className="group overflow-hidden rounded-xl border bg-card dark:bg-slate-950">
      <div className="relative aspect-square overflow-hidden bg-muted dark:bg-slate-950">
        <Link href={`/products/${product.id}`}>
          <Image
            src={product.imageUrl}
            alt={product.productName}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        </Link>

      </div>

      <div className="space-y-3 p-4">
        <Link href={`/products/${product.id}`}>
          <h3 className="line-clamp-1 font-semibold transition-colors hover:text-primary">
            {product.productName}
          </h3>
        </Link>

        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-bold sm:text-base">
            ${product.price.toFixed(2)}
          </span>

          <Button
            size="icon"
            variant="outline"
            className="size-8"
            disabled={product.stock <= 0 || isPending}
            onClick={() => addToCart({ productId: product.id, quantity: 1 })}
            aria-label={`Add ${product.productName} to cart`}
          >
            <ShoppingCart className="size-4" />
            <span className="sr-only">
              {product.stock <= 0
                ? `${product.productName} is out of stock`
                : `Add ${product.productName} to cart`}
            </span>
          </Button>
        </div>
      </div>
    </article>
  );
};

export default FeaturedProductCard;
