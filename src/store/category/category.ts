import axios from 'axios'
import { create } from 'zustand'

interface SubCategory {
    id: number
    subCategoryName: string
}

interface Category {
    id: number
    categoryImage: string
    categoryName: string
    subCategories: SubCategory[]
}

interface CategoryState {
    data: Category[]
}
export const useCategoryStore = create<CategoryState>((set) => ({
    data: [],
    getCategories: async () => {
        try {
            const { data } = await axios.get(
                `${import.meta.env.VITE_API_URL}/Category/get-categories`
            )            
            set({
                data: data.data,
            })
        } catch (error) {
            console.error(error)
        }
    },
}))