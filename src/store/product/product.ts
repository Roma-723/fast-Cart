import axios from 'axios'
import { create } from 'zustand'

interface SubCategory {
    id: number
    subCategoryName: string
}

interface Category {
    id: number
    pageNumber: number
    pageSize: number
    categoryImage: string
    categoryName: string,
    totalRecord: number,

}

interface CategoryState {
    data: Category[]
}
export const useProductStore = create<CategoryState>((set) => ({
    data: [],
    getProducts: async () => {
        try {
            const { data } = await axios.get(
                `${import.meta.env.VITE_API_URL}/Product/get-products`)
                set({
                data: data.data.products,
            })
        } catch (error) {
            console.error(error)
        }
    },
})) 