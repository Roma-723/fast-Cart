import axios from 'axios'
import { create } from 'zustand'

interface ProductImage {
  id: number
  images: string
}

interface ProductUser {
  userId: string
  userName: string
  fullName: string
  imageName: string
}

interface ProductInfoFromCart {
  id: number
  quantity: number
}

export interface ProductItem {
  id: number
  productName: string
  image: string
  color: string
  price: number
  hasDiscount: boolean
  discountPrice: number
  quantity: number
  productInMyCart: boolean
  categoryId: number
  categoryName: string
  productInfoFromCart: ProductInfoFromCart | null
}

export interface ProductById {
  id: number
  brand: string
  color: string
  productInMyCart: boolean
  images: ProductImage[]
  users: ProductUser[]
  productInfoFromCart: ProductInfoFromCart
  productName: string
  description: string
  quantity: number
  weight: string
  size: string
  code: string
  price: number
  hasDiscount: boolean
  discountPrice: number
  subCategoryId: number
}

interface ProductState {
  data: ProductItem[]
  productById: ProductById | null
  loading: boolean
  getProducts: () => Promise<void>
  getById: (id: number) => Promise<void>
}

export const useProductStore = create<ProductState>((set) => ({
  data: [],
  productById: null,
  loading: false,

  getProducts: async () => {
    try {
      set({ loading: true })
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_URL}/Product/get-products`
      )

      set({
        data: data.data.products,
        loading: false,
      })
    } catch (error) {
      console.error(error)
      set({ loading: false })
    }
  },

  getById: async (id: number) => {
    try {
      set({ loading: true })
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_URL}/Product/get-product-by-id?id=${id}`
      )

      set({
        productById: data.data,
        loading: false,
      })
    } catch (error) {
      console.error(error)
      set({ loading: false })
    }
  },
}))