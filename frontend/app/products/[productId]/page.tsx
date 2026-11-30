'use client';

import { useState } from 'react';
import LeftSection from '@/components/web/product-details-components/left-section';
import Rightsection from '@/components/web/product-details-components/right-section';
import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';
import LoadingSpinner from '@/components/web/loading-spinner';
import { useProductById } from '@/hooks/query-hooks/product/use-product-by-id';
import { useCreateCart } from '@/hooks/query-hooks/cart/use-create- cart';
import Link from 'next/link';

const images = [
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&auto=format&fit=crop&q=60',
];

const colors = [
  { name: 'Black', class: 'bg-black' },
  { name: 'White', class: 'bg-white border border-gray-300' },
  { name: 'Blue', class: 'bg-blue-600' },
];

export type productDataType = {
  id:number;
  productName :string;
  description : string
  image : string;
  price : number;
  stock : number;

}

export default function ProductDetails() {
  const [selectedImage, setSelectedImage] = useState<number>(0);
  const [selectedColor, setSelectedColor] = useState<string>('Black');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<string>('Description');
  const params = useParams<{ productId: string }>();
  const productId:number =Number(params.productId);
  const router = useRouter();
  const { data: productData, isLoading, isError } = useProductById(productId);
  const { mutate: addCartItem, isPending: isAddingToCart } = useCreateCart();

  const addToCart = () => {
    addCartItem(
      { productId, quantity },
      { onSuccess: () => router.push('/cart') },
    );
  };

  if(isLoading || isAddingToCart) return <LoadingSpinner/>
  if (isError || !productData) {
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
    <div className="max-w-7xl mx-auto px-4 py-8 bg-white dark:bg-slate-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-200">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Section: Image Gallery & Tabs */}
      <LeftSection 
        productData = {productData}
        images={images}
        selectedImage={selectedImage}
        setSelectedImage={setSelectedImage}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        />

        {/* Right Section: Product Information & Purchase Controls */}
       
       
        <Rightsection  
        productData = {productData}
        colors={colors}
        selectedColor={selectedColor}
        setSelectedColor={setSelectedColor}
        quantity={quantity}
        setQuantity={setQuantity}
        addToCart={addToCart}
        />
       
      </div>
    </div>
  );
}