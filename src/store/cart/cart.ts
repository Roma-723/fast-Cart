  import { create } from "zustand"
  import { axiosRequest } from "../../utils/url"

  const API = import.meta.env.VITE_API_URL

  interface Product {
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
    categoryName: string | null
    productInfoFromCart: null
  }

  interface ProductInCart {
    product: Product
    id: number
    quantity: number
  }

  interface CartItem {
    productsInCart: ProductInCart[]
    totalProducts: number
    totalPrice: number
    totalDiscountPrice: number
  }

  interface CartState {
    dataCart: CartItem[]
    loading: boolean
    error: string | null
    getCart: () => Promise<void>
    addToCart: (id: number) => Promise<boolean | void>
    increaseCart: (id: number) => Promise<void>
    reduceCart: (id: number) => Promise<void>
    deleteCart: (id: number) => Promise<void>
    clearCart: () => Promise<void>
  }

  export const useCartStore = create<CartState>((set, get) => ({
    dataCart: [],
    loading: false,
    error: null,

    getCart: async () => {
      try {
        const { data } = await axiosRequest.get("/Cart/get-products-from-cart")
        set({ dataCart: data.data, })
      } catch (error: any) {
        console.error(error)
        set({ error: error.message, loading: false })
      }
    },

    addToCart: async (id: number) => {
      try {
        await axiosRequest.post(`${API}/Cart/add-product-to-cart?id=${id}`)
        await get().getCart()
        return true
      } catch (error: any) {
        console.error(error)
        set({ error: error.message })
        return false
      }
    },

    increaseCart: async (id: number) => {
      try {
        await axiosRequest.put(`${API}/Cart/increase-product-in-cart?id=${id}`)
        await get().getCart()
      } catch (error: any) {
        console.error(error)
        set({ error: error.message })
      }
    },

    reduceCart: async (id: number) => {
      try {
        await axiosRequest.put(`${API}/Cart/reduce-product-in-cart?id=${id}`)
         get().getCart()
      } catch (error: any) {
        console.error(error)
        set({ error: error.message })
      }
    },

    deleteCart: async (id: number) => {
      try {
        await axiosRequest.delete(`${API}/Cart/delete-product-from-cart?id=${id}`)
        await get().getCart()
      } catch (error: any) {
        console.error(error)
        set({ error: error.message })
      }
    },

    clearCart: async () => {
      try {
        await axiosRequest.delete(`${API}/Cart/clear-cart`)
        await get().getCart()
      } catch (error: any) {
        console.error(error)
        set({ error: error.message })
      }
    },
  }))