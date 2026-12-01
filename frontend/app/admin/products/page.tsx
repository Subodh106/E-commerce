"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Trash2,
  Eye,
  Package,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCategories } from "@/hooks/query-hooks/category/use-categories";
import { useAdminProducts } from "@/hooks/query-hooks/admin/use-admin-products";
import { useDeleteProductById } from "@/hooks/query-hooks/product/use-delete-product-by-id";
import LoadingSpinner from "@/components/web/loading-spinner";
import { useQueryClient } from "@tanstack/react-query";
import { categoryKey } from "@/query-keys/categories.key";
import { adminKey } from "@/query-keys/admin.key";


export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [selectedcategory, setselectedCategory] = useState("all");
  const { data: categories = [], isError: categoriesError } = useCategories();
  const {
    data: productsResponse,
    isLoading,
    isError: productsError,
    refetch,
  } = useAdminProducts();
  const products = useMemo(() => productsResponse?.data ?? [], [productsResponse]);
  const deleteProductMutation = useDeleteProductById();
  const queryClient = useQueryClient();

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        !query ||
        product.productName.toLowerCase().includes(query) ||
        product?.category?.name.toLowerCase().includes(query);

      const matchesCategory =
        selectedcategory=== "all" || product.category?.name === selectedcategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, selectedcategory]);

  const totalProducts = products.length;

  const inStock = products.filter((product) => product.stock > 10).length;

  const lowStock = products.filter(
    (product) => product.stock > 0 && product.stock <= 10
  ).length;

  const outOfStock = products.filter(
    (product) => product.stock === 0
  ).length;

  const getStockStatus = (stock: number) => {
    if (stock === 0) {
      return {
        label: "Out of stock",
        className:
          "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300",
      };
    }

    if (stock <= 10) {
      return {
        label: "Low stock",
        className:
          "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300",
      };
    }

    return {
      label: "In stock",
      className:
        "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300",
    };
  };

  if(isLoading) return <LoadingSpinner/>
  if(productsError || categoriesError) {
    return (
      <div className="py-16 text-center text-red-600">
        <p>Unable to load products or categories.</p>
        <Button
          variant="outline"
          onClick={() => {
            void refetch();
            void queryClient.invalidateQueries({ queryKey: categoryKey.all });
            void queryClient.invalidateQueries({ queryKey: adminKey.products() });
          }}
          className="mt-4"
        >
          Try again
        </Button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-6 text-slate-950 dark:bg-slate-950 dark:text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl space-y-6">

        {/* Header */}
        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">
              Products
            </h1>

            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Manage your products and inventory.
            </p>
          </div>

          <Button
            className="w-full bg-slate-950 text-slate-100 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-300 sm:w-auto "
          >
            <Link href="/admin/products/create" className="flex items-center gap-2 ">
              <Plus className="mr-2 h-4 w-4" />
              <span>Add Product</span>
            </Link>
          </Button>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          <StatCard
            title="Total Products"
            value={totalProducts}
          />

          <StatCard
            title="In Stock"
            value={inStock}
          />

          <StatCard
            title="Low Stock"
            value={lowStock}
          />

          <StatCard
            title="Out of Stock"
            value={outOfStock}
          />
        </section>

        {/* Filters */}
        <section className="rounded-lg border border-slate-300 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          <div className="flex flex-col gap-3 sm:flex-row">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="pl-9"
              />
            </div>

            {/* Category */}
            <Select value={selectedcategory}
            onValueChange={(value) => {
              if (value !== null) setselectedCategory(value);
            }}
            >
              <SelectTrigger className="w-full sm:w-50">
                <SelectValue placeholder="Category" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="all">
                  All Categories
                </SelectItem>

                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.category}>
                    {category.category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </section>

        {/* Products */}
        <section className="overflow-hidden rounded-lg border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900">

          {/* Desktop */}
          <div className="hidden md:block">
            <div className="overflow-x-auto">
              <table className="w-full min-w-187.5">
                <thead className="border-b border-slate-300 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold">
                      Product
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold">
                      Category
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold">
                      Price
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold">
                      Stock
                    </th>

                    <th className="px-6 py-4 text-right text-sm font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredProducts.map((product) => {
                    const stock = getStockStatus(product.stock);

                    return (
                      <tr
                        key={product.id}
                        className="border-b border-slate-200 last:border-0 dark:border-slate-800"
                      >
                        {/* Product */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <Image
                              src={product.imageUrl}
                              alt={product.productName}
                              width={48}
                              height={48}
                              className="h-12 w-12 rounded-md border border-slate-300 object-cover dark:border-slate-700"
                            />

                            <div>
                              <p className="font-medium">
                                {product.productName}
                              </p>

                              <p className="text-xs text-slate-500">
                                ID: {product.id}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Category */}
                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                          {product.category?.name}
                        </td>

                        {/* Price */}
                        <td className="px-6 py-4 text-sm font-medium">
                          ${product.price.toFixed(2)}
                        </td>

                        {/* Stock */}
                        <td className="px-6 py-4">
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-medium ${stock.className}`}
                          >
                            {product.stock} — {stock.label}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="px-6 py-4">
                          <div className="flex justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                            >
                              <Link href={`/products/${product.id}`}>
                                <Eye className="h-4 w-4" />
                              </Link>
                            </Button>

                            <Button
                              variant="ghost"
                              size="icon"
                            >
                              <Link href={`/admin/products/${product.id}`}>
                                <Pencil className="h-4 w-4" />
                              </Link>
                            </Button>

                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => deleteProductMutation.mutate(product.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile */}
          <div className="divide-y divide-slate-200 md:hidden dark:divide-slate-800">
            {filteredProducts.map((product) => {
              const stock = getStockStatus(product.stock);

              return (
                <div
                  key={product.id}
                  className="p-4"
                >
                  <div className="flex gap-3">
                    <Image
                      src={product.imageUrl}
                      alt={product.productName}
                      width={64}
                      height={64}
                      className="h-16 w-16 shrink-0 rounded-md border border-slate-300 object-cover dark:border-slate-700"
                    />

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="truncate font-medium">
                            {product.productName}
                          </h3>

                          <p className="mt-1 text-xs text-slate-500">
                            {product.category?.name}
                          </p>
                        </div>

                        <DropdownMenu>
                          <DropdownMenuTrigger >
                         
                              <MoreHorizontal className="h-4 w-4" />

                          </DropdownMenuTrigger>

                          <DropdownMenuContent align="end">
                            <DropdownMenuItem >
                              <Link href={`/products/${product.id}`}>
                                <Eye className="mr-2 h-4 w-4" />
                                View
                              </Link>
                            </DropdownMenuItem>

                            <DropdownMenuItem >
                              <Link href={`/admin/products/${product.id}`}>
                                <Pencil className="mr-2 h-4 w-4" />
                                Edit
                              </Link>
                            </DropdownMenuItem>

                            <DropdownMenuSeparator />

                            <DropdownMenuItem
                              onClick={() =>
                                deleteProductMutation.mutate(product.id)
                              }
                              className="text-red-600 dark:text-red-400"
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-3">
                        <span className="text-sm font-semibold">
                          ${product.price.toFixed(2)}
                        </span>

                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${stock.className}`}
                        >
                          {product.stock} — {stock.label}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Empty state */}
          {filteredProducts.length === 0 && (
            <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
              <Package className="h-10 w-10 text-slate-400" />

              <h3 className="mt-4 font-semibold">
                No products found
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Try changing your search or category filter.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function StatCard({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <div className="rounded-lg border border-slate-300 bg-white p-4 dark:border-slate-700 dark:bg-slate-900 sm:p-5">
      <p className="text-sm text-slate-600 dark:text-slate-400">
        {title}
      </p>

      <p className="mt-2 text-2xl font-bold sm:text-3xl">
        {value}
      </p>
    </div>
  );
}