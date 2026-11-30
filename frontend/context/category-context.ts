"use client"

import type { CategoryType } from "@/Types/category.type"
import { createContext } from "react"

export type CategoryContextType = {
    categories :CategoryType[]
     setCategories: React.Dispatch<React.SetStateAction<CategoryType[]>>
     fetchCategories :()=>void ,
    loading:boolean
}

export const CategoryContext = createContext<CategoryContextType|null>(null);