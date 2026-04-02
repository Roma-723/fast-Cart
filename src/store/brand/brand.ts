import { create } from 'zustand'
import axios from 'axios'

interface IBrand {
  id: number
  brandName: string
}

interface BrandState {
  data: IBrand[]
  loading: boolean
  getBrands: () => Promise<void>
}

export const useBrandStore = create<BrandState>((set) => ({
  data: [],
  loading: false,

  getBrands: async () => {
    set({ loading: true })
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_URL}/Brand/get-brands`
      )
      set({ data: data.data, loading: false })
    } catch (error) {
      console.error(error)
      set({ loading: false })
    }
  },
}))