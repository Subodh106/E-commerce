"use client";

import { Button } from "@/components/ui/button";
import { CategorySection } from "@/components/web/home-components/category-section";
import { FeaturedProductsSection } from "@/components/web/home-components/featured-products-section";
import { FeaturesSection } from "@/components/web/home-components/feature-section";
import { HeroSection } from "@/components/web/home-components/hero-section";
import { useHome } from "@/hooks/query-hooks/home/use-home";
import { Separator } from "@base-ui/react";

export default function HomePage() {
  const { data, isPending, isError, refetch } = useHome();

  return (
    <div className="min-h-screen flex gap-3 flex-col bg-white dark:bg-slate-950">
      <HeroSection />
      <Separator />
      <FeaturesSection />
      {isPending ? (
        <p className="py-12 text-center text-muted-foreground" role="status">
          Loading home content...
        </p>
      ) : isError ? (
        <section className="py-12 text-center" role="alert">
          <p className="mb-4 text-red-600">
            Unable to load home content. Please try again.
          </p>
          <Button type="button" variant="outline" onClick={() => void refetch()}>
            Retry
          </Button>
        </section>
      ) : data ? (
        <>
          <CategorySection categories={data.categories} />
          <FeaturedProductsSection products={data.featuredProducts} />
        </>
      ) : null}
    </div>
  );
}