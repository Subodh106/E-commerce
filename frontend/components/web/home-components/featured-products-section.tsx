import Link from "next/link"
import { ArrowRight } from "lucide-react"

import type { ProductType } from "@/Types/product.types"
import FeaturedProductCard from "./featured-product-card"

export function FeaturedProductsSection({ products }: { products: ProductType[] }) {
  return (
    <section className="border-t py-12 md:py-16 dark:bg-slate-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Featured Products
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Discover some of our most popular products.
            </p>
          </div>

          <Link
            href="/products"
            className="hidden items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-muted sm:flex"
          >
            View all
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <FeaturedProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="py-8 text-center text-muted-foreground">
            No products are available right now.
          </p>
        )}

        <div className="mt-6 sm:hidden">
          <Link
            href="/products"
            className="flex w-full items-center justify-center gap-2 rounded-lg border px-2.5 py-2 text-sm font-medium hover:bg-muted"
          >
            View all products
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
