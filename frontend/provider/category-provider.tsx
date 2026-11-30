"use client"

import type { CategoryType } from '@/Types/category.type'
import { CategoryContext } from '@/context/category-context'
import { getAllCateogry } from '@/services/categoryService'
import React, { useCallback, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { getBackendErrorMessage } from '@/lib/api-errors'

export function CategoryProvider({ children }: { children: React.ReactNode }) {
  const [categories, setCategories] = useState<CategoryType[]>([])
  const [loading , setLoading] = useState<boolean>(false);

  const fetchCategories = useCallback(async()=>{
      setLoading(true);
      try {
        const response = await getAllCateogry();
        setCategories(response?.data?.data);
      } catch (error:unknown) {
        toast.error(getBackendErrorMessage(error, "Unable to load categories."));
      }finally{
        setLoading(false);
      }
  },[]);

const value = useMemo(
  ()=>({
    categories,
    setCategories,
    fetchCategories,
    loading
  }),
  [categories,fetchCategories,loading]
)

  return (
    <CategoryContext.Provider
      value={value}>
      {children}
    </CategoryContext.Provider>
  )
}