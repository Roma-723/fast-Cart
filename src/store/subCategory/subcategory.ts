import { create } from 'zustand'
import axios from 'axios'

interface ISubCategory {
  id: number
  subCategoryName: string
}

interface SubCategoryState {
  data: ISubCategory[]
  loading: boolean
  getSubCategory: () => Promise<void>
}

export const useSubCategoryStore = create<SubCategoryState>((set) => ({
  data: [],
  loading: false,

  getSubCategory: async () => {
    set({ loading: true })
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_URL}/SubCategory/get-sub-category`
      )
      set({ data: data.data, loading: false })
    } catch (error) {
      console.error(error)
      set({ loading: false })
    }
  },
}))