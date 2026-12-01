"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/web/loading-spinner";
import { useCreateCart } from "@/hooks/query-hooks/cart/use-create- cart";
import { useProductById } from "@/hooks/query-hooks/product/use-product-by-id";

export default function ProductDetailsPage() {
  const params = useParams<{ productId: string }>();
  const productId = Number(params.productId);
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const productQuery = useProductById(productId);
  const addToCart = useCreateCart();
  const product = productQuery.data;

  if (productQuery.isPending) {
    return <LoadingSpinner />;
  }

  if (productQuery.isError || !product) {
    return (
      <div className="mx-auto max-w-xl py-20 text-center">
        <p className="mb-4 text-slate-600">Unable to load this product.</p>
        <Link href="/products" className="text-primary underline">
          Return to products
        </Link>
      </div>
    );
  }

  return (
    <main className="mx-auto grid max-w-7xl gap-10 px-4 py-8 text-zinc-900 dark:text-zinc-100 md:grid-cols-2 md:px-6">
      <div className="relative aspect-square overflow-hidden rounded-2xl border bg-muted">
        <Image
          src={product.imageUrl}
          alt={product.productName}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <section className="flex flex-col gap-6">
        <div>
          {product.category && (
            <p className="mb-2 text-sm text-muted-foreground">
              {product.category.name}
            </p>
          )}
          <h1 className="text-3xl font-bold tracking-tight">{product.productName}</h1>
          <p className="mt-4 text-2xl font-semibold">${product.price.toFixed(2)}</p>
        </div>

        <p className="leading-7 text-muted-foreground">{product.description}</p>
        <p className="text-sm text-muted-foreground">
          {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
        </p>

        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Decrease quantity"
            disabled={quantity <= 1}
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
          >
            <Minus />
          </Button>
          <span aria-live="polite" className="min-w-8 text-center font-medium">
            {quantity}
          </span>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Increase quantity"
            disabled={quantity >= product.stock}
            onClick={() => setQuantity((current) => Math.min(product.stock, current + 1))}
          >
            <Plus />
          </Button>
        </div>

        <Button
          type="button"
          className="w-full sm:w-fit"
          disabled={product.stock <= 0 || addToCart.isPending}
          onClick={() =>
            addToCart.mutate(
              { productId, quantity },
              { onSuccess: () => router.push("/cart") },
            )
          }
        >
          <ShoppingCart />
          {addToCart.isPending ? "Adding to cart..." : "Add to cart"}
        </Button>
      </section>
    </main>
  );
}
