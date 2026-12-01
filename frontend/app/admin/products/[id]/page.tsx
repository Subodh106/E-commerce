"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import type { FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import LoadingSpinner from "@/components/web/loading-spinner";
import { useCategories } from "@/hooks/query-hooks/category/use-categories";
import { useProductById } from "@/hooks/query-hooks/product/use-product-by-id";
import { useUpdateProduct } from "@/hooks/query-hooks/product/use-update-product";

export default function EditProductPage() {
  const params = useParams<{ id: string }>();
  const productId = Number(params.id);
  const productQuery = useProductById(productId);
  const categoriesQuery = useCategories();
  const updateProduct = useUpdateProduct();
  const product = productQuery.data;
  const categories = categoriesQuery.data ?? [];

  if (!Number.isSafeInteger(productId) || productId <= 0) {
    return <p className="py-16 text-center text-red-600">Invalid product ID.</p>;
  }

  if (productQuery.isLoading || categoriesQuery.isLoading) {
    return <LoadingSpinner />;
  }

  if (productQuery.isError || categoriesQuery.isError || !product) {
    return (
      <div className="space-y-4 py-16 text-center">
        <p className="text-red-600">Unable to load product details.</p>
        <Button
          variant="outline"
          onClick={() => {
            void productQuery.refetch();
            void categoriesQuery.refetch();
          }}
        >
          Try again
        </Button>
      </div>
    );
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    updateProduct.mutate({
      productId,
      input: {
        productName: String(formData.get("productName")),
        description: String(formData.get("description")),
        price: Number(formData.get("price")),
        stock: Number(formData.get("stock")),
        categoryId: Number(formData.get("categoryId")),
      },
    });
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Edit product</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Update catalog details and inventory.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-lg border border-slate-300 bg-white p-6 dark:border-slate-700 dark:bg-slate-900"
      >
        <div className="space-y-2">
          <label htmlFor="productName" className="text-sm font-medium">Product name</label>
          <Input
            id="productName"
            name="productName"
            defaultValue={product.productName}
            minLength={5}
            maxLength={20}
            required
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="description" className="text-sm font-medium">Description</label>
          <Textarea
            id="description"
            name="description"
            defaultValue={product.description}
            minLength={2}
            maxLength={500}
            required
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="price" className="text-sm font-medium">Price (NPR)</label>
            <Input
              id="price"
              name="price"
              type="number"
              min="0.01"
              step="0.01"
              defaultValue={product.price}
              required
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="stock" className="text-sm font-medium">Stock quantity</label>
            <Input
              id="stock"
              name="stock"
              type="number"
              min="0"
              step="1"
              defaultValue={product.stock}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="categoryId" className="text-sm font-medium">Category</label>
          <select
            id="categoryId"
            name="categoryId"
            defaultValue={product.category?.id ?? ""}
            required
            className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-950 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            <option value="" disabled>Select category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.category}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Link
            href="/admin/products"
            className="inline-flex h-8 items-center justify-center rounded-lg border border-border bg-background px-2.5 text-sm font-medium hover:bg-muted"
          >
            Cancel
          </Link>
          <Button type="submit" disabled={updateProduct.isPending}>
            {updateProduct.isPending ? "Saving..." : "Save changes"}
          </Button>
        </div>
      </form>
    </div>
  );
}
