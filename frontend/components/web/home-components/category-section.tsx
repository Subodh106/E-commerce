import Link from "next/link"
import {
  ArrowRight,
  Headphones,
  Shirt,
  ShoppingBag,
} from "lucide-react"

import type { HomeCategoryType } from "@/Types/home.types"

export function CategorySection({ categories }: { categories: HomeCategoryType[] }) {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Shop by Categories
            </h2>

            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Browse top categories and find products you&apos;ll love.
            </p>
          </div>

          <Link
            href="/products"
            className="hidden shrink-0 items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-muted sm:flex"
          >
            View all
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => {
            const categoryName = category.category.toLowerCase()
            const Icon = categoryName.includes("electronic")
              ? Headphones
              : categoryName.includes("cloth")
                ? Shirt
                : ShoppingBag

            return (
              <Link
                key={category.id}
                href={`/products?category=${encodeURIComponent(category.category)}`}
                className="group overflow-hidden rounded-xl border bg-card dark:bg-slate-950 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative p-4">
                  <div className="flex size-10 items-center justify-center rounded-full border bg-background dark:bg-slate-950 shadow-sm">
                    <Icon className="size-5 text-primary" />
                  </div>

                  <div className="pt-3">
                    <h3 className="font-semibold transition-colors group-hover:text-primary">
                      {category.category}
                    </h3>

                    <p className="mt-1 text-sm text-muted-foreground">
                      {category.productCount} Products
                    </p>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Mobile View All */}
        <div className="mt-6 sm:hidden">
          <Link
            href="/products"
            className="flex w-full items-center justify-center gap-2 rounded-lg border px-2.5 py-2 text-sm font-medium hover:bg-muted"
          >
            View all categories
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}