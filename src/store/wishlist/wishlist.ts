export interface WishlistItem {
  id: number
  productName: string
  image: string
  price: number
  discountPrice?: number
  hasDiscount?: boolean
}

const WISHLIST_KEY = "wishlist"

export const getWishlist = (): WishlistItem[] => {
  const data = localStorage.getItem(WISHLIST_KEY)
  return data ? JSON.parse(data) : []
}

export const isInWishlist = (id: number): boolean => {
  const data = getWishlist()
  return data.some((item) => item.id === id)
}

export const toggleWishlist = (product: WishlistItem): WishlistItem[] => {
  const data = getWishlist()
  const exists = data.some((item) => item.id === product.id)

  let updated: WishlistItem[] = []

  if (exists) {
    updated = data.filter((item) => item.id !== product.id)
  } else {
    updated = [...data, product]
  }

  localStorage.setItem(WISHLIST_KEY, JSON.stringify(updated))
  window.dispatchEvent(new Event("wishlistUpdated"))
  return updated
}

export const removeFromWishlist = (id: number): WishlistItem[] => {
  const updated = getWishlist().filter((item) => item.id !== id)
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(updated))
  window.dispatchEvent(new Event("wishlistUpdated"))
  return updated
}