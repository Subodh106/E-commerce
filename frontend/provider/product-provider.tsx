"use client"

import { ProductContext } from "@/context/product-context"
import { getAllProducts, pathVariablesType } from "@/services/productService";
import { ProductType } from "@/Types/home.types";
import { useCallback, useMemo, useState } from "react"
import { toast } from "sonner";
import { getBackendErrorMessage } from "@/lib/api-errors";

export default function ProductProvider({children}:{children:React.ReactNode}){
    const[products , setProducts] = useState<ProductType[]>([]);
    const[loading , setLoading] = useState<boolean>(false);

    const fetchProducts = useCallback(async(pathVariables : pathVariablesType)=>{
        setLoading(true)
        try {
            const response = await getAllProducts(pathVariables);
            console.log(response);
            setProducts(response?.data?.data ?? []);
        } catch (error:unknown) {
            toast.error(getBackendErrorMessage(error, "Unable to load products."));
        }finally{
            setLoading(false)
        }
    },[])

    const value = useMemo(
        ()=>({
            products,
            setProducts,
            fetchProducts,
            loading
        }),
        [products,fetchProducts,loading]
    )
    
    return(
        <ProductContext.Provider value={value} >
            {children}
        </ProductContext.Provider>
    )
}