"use client"
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ShoppingBasket,
  MoveLeftIcon,
} from 'lucide-react';
import { Button  } from '@/components/ui/button';

import Breadcrumb from '@/components/web/cart/Breadcrumb';
import ListItems from '@/components/web/cart/list-items';
import OrderSummaryCard from '@/components/web/cart/order-summary-card';
import LoadingSpinner from '@/components/web/loading-spinner';
import Link from 'next/link';
import { useCart } from '@/hooks/query-hooks/cart/use-cart';
import { useCartMutations } from '@/hooks/query-hooks/cart/use-cart-mutations';

export default function CartPage() {
  // UI States
  const router = useRouter();
  const [isCheckingOut, setIsCheckingOut] = useState<boolean>(false);
  const [selectedCartItemIds, setSelectedCartItemIds] = useState<number[]>([]);
  const { data: cartResponse, isLoading, isError } = useCart();
  const { clearCart } = useCartMutations();
  const cart = cartResponse?.data.cartItems ?? [];
  const selectedCartItems = cart.filter((item) => selectedCartItemIds.includes(item.id));
  const subTotal = selectedCartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const totalItemCount = cart.length;

  const handleCheckoutProcess = () => {
    const cartItemIdsToCheckout = selectedCartItems.map((item) => item.id);
    if (cartItemIdsToCheckout.length === 0) return;

    setIsCheckingOut(true);
    router.push(`/checkout?items=${cartItemIdsToCheckout.join(",")}`);
  };

  if(isLoading) return <LoadingSpinner/>

  return (
   
      <div>
      {/* Main */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <Breadcrumb/>

        {isError ? (
          <div className="py-16 text-center text-red-600">
            Unable to load your cart. Please try again.
          </div>
        ) : cart.length === 0 ? (
          /* EMPTY CART SCREEN */
          <div className="max-w-md mx-auto text-center py-16 px-6 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="w-16 h-16 bg-slate-100 dark:bg-slate-950 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingBasket className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">Your cart is empty</h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6">
              Looks like you haven&apos;t added anything to your cart yet.
            </p>
              <Link href="/products">
              <Button  variant="default" className="gap-2">
              <MoveLeftIcon className='w-4 h-4'/>
                  Continue Shopping 
            </Button>
              </Link>
          </div>
        ) : (
          /* 2-COLUMN CART CONTENT LAYOUT */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* COLUMN 1: ITEMS LIST (8 cols) */}
              <ListItems
                cart={cart}
                totalItemCount={totalItemCount}
                clearCart={clearCart}
                selectedCartItemIds={selectedCartItemIds}
                onToggleItemSelection={(cartItemId, isSelected) => {
                  setSelectedCartItemIds((currentIds) =>
                    isSelected
                      ? [...new Set([...currentIds, cartItemId])]
                      : currentIds.filter((id) => id !== cartItemId)
                  );
                }}
                />

            {/* COLUMN 2: ORDER SUMMARY CARD (4 cols) */}
              <OrderSummaryCard
                subTotal={subTotal}
                isCheckingOut = {isCheckingOut}
                selectedItemCount={selectedCartItems.length}
                handleCheckOutProcess={handleCheckoutProcess}
            />

          </div>
        )}
      </main>

      </div>
  );
}