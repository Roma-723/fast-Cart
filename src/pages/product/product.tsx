import React, { useEffect, useMemo, useState } from "react"
import { ChevronUp, Heart, Eye } from "lucide-react"
import { useCategoryStore } from "../../store/category/category"
import { useBrandStore } from "../../store/brand/brand"
import { useNavigate } from "react-router-dom"
import { useProductStore } from "../../store/product/product"
import { useCartStore } from "../../store/cart/cart"
import toast, { Toaster } from "react-hot-toast"

const features = [
  "Metallic",
  "Plastic cover",
  "8GB Ram",
  "Super power",
  "Large Memory",
]

interface WishlistItem {
  id: number
  productName: string
  image: string
  price: number
  discountPrice: number
  hasDiscount: boolean
}

const Product = () => {
  const navigate = useNavigate()

  const { data: categories, getCategories } = useCategoryStore()
  const { data: brands, getBrands, loading: brandLoading } = useBrandStore()
  const { data: products, getProducts, loading: productLoading } = useProductStore()
  const { addToCart } = useCartStore()

  const [selectedBrands, setSelectedBrands] = useState<number[]>([])
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])
  const [wishlist, setWishlist] = useState<WishlistItem[]>([])

  const getWishlistFromStorage = (): WishlistItem[] => {
    const data = localStorage.getItem("wishlist")
    return data ? JSON.parse(data) : []
  }

  useEffect(() => {
    getCategories()
    getBrands()
    getProducts()
    setWishlist(getWishlistFromStorage())
  }, [])

  const toggleBrand = (id: number) => {
    setSelectedBrands((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const toggleFeature = (feature: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feature)
        ? prev.filter((item) => item !== feature)
        : [...prev, feature]
    )
  }

  const isWishlisted = (id: number) => {
    return wishlist.some((item) => item.id === id)
  }

  const handleToggleWishlist = (item: WishlistItem) => {
    const existingWishlist = getWishlistFromStorage()
    const exists = existingWishlist.some((product) => product.id === item.id)

    const updatedWishlist = exists
      ? existingWishlist.filter((product) => product.id !== item.id)
      : [...existingWishlist, item]

    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist))
    setWishlist(updatedWishlist)
    window.dispatchEvent(new Event("wishlistUpdated"))

    if (exists) {
      toast.error("Removed from wishlist")
    } else {
      toast.success("Successfully added to wishlist")
    }
  }

  const handleAddToCart = async (id: number) => {
    try {
      const result = await addToCart(id)
      if (result !== false) {
        toast.success("Product added to cart")
      } else {
        toast.error("Product was not added")
      }
    } catch {
      toast.error("Something went wrong")
    }
  }

  const filteredProducts = useMemo(() => {
    return products || []
  }, [products])

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 2000,
          style: {
            borderRadius: "12px",
            padding: "12px 16px",
            fontSize: "14px",
          },
        }}
      />

      <div className="flex flex-col gap-8 lg:flex-row">
        <aside className="w-full lg:max-w-[250px] lg:border-r lg:border-gray-200 lg:pr-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 lg:border-0 lg:bg-transparent lg:p-0">
            <div className="border-b border-gray-200 pb-5">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-[16px] font-semibold text-[#222222]">Category</p>
                <ChevronUp size={16} className="text-gray-500" />
              </div>

              <div className="space-y-3">
                <p className="cursor-pointer text-[15px] text-red-500">All products</p>

                {categories?.map((item) => (
                  <p
                    key={item.id}
                    className="cursor-pointer text-[15px] text-[#666666] transition hover:text-red-500"
                  >
                    {item.categoryName}
                  </p>
                ))}

                <button className="text-[15px] text-red-500 transition hover:text-red-600">
                  See all
                </button>
              </div>
            </div>

            <div className="border-b border-gray-200 py-5">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-[16px] font-semibold text-[#222222]">Brands</p>
                <ChevronUp size={16} className="text-gray-500" />
              </div>

              {brandLoading ? (
                <p className="text-sm text-gray-500">Loading...</p>
              ) : (
                <div className="space-y-3">
                  {brands?.map((item) => (
                    <label
                      key={item.id}
                      className="flex cursor-pointer items-center gap-3"
                    >
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(item.id)}
                        onChange={() => toggleBrand(item.id)}
                        className="h-4 w-4 rounded border border-gray-300 accent-red-500"
                      />
                      <span className="text-[15px] text-[#444444]">
                        {item.brandName}
                      </span>
                    </label>
                  ))}

                  <button className="pt-1 text-[15px] text-red-500 transition hover:text-red-600">
                    See all
                  </button>
                </div>
              )}
            </div>

            <div className="pt-5">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-[16px] font-semibold text-[#222222]">Features</p>
                <ChevronUp size={16} className="text-gray-500" />
              </div>

              <div className="space-y-3">
                {features.map((item) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-center gap-3"
                  >
                    <input
                      type="checkbox"
                      checked={selectedFeatures.includes(item)}
                      onChange={() => toggleFeature(item)}
                      className="h-4 w-4 rounded border border-gray-300 accent-red-500"
                    />
                    <span className="text-[15px] text-[#444444]">{item}</span>
                  </label>
                ))}

                <button className="pt-1 text-[15px] text-red-500 transition hover:text-red-600">
                  See all
                </button>
              </div>
            </div>
          </div>
        </aside>

        <section className="flex-1">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-lg font-semibold text-[#222222]">Products</p>
            <p className="text-sm text-gray-500">
              {filteredProducts?.length || 0} items
            </p>
          </div>

          {productLoading ? (
            <p className="text-sm text-gray-500">Loading...</p>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts?.map((item) => (
                <div key={item.id} className="w-full">
                  <div className="group relative overflow-hidden rounded-2xl bg-[#f5f5f5] px-4 py-4">
                    {item.hasDiscount && (
                      <span className="absolute left-3 top-3 z-20 rounded bg-red-500 px-3 py-1 text-xs text-white">
                        SALE
                      </span>
                    )}

                    <div className="absolute right-3 top-3 z-20 flex flex-col gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleToggleWishlist(item)
                        }}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-105"
                      >
                        <Heart
                          size={18}
                          className={
                            isWishlisted(item.id)
                              ? "fill-red-500 text-red-500"
                              : "text-black"
                          }
                        />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          navigate(`/details/${item.id}`)
                        }}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-105"
                      >
                        <Eye size={18} />
                      </button>
                    </div>

                    <div
                      onClick={() => navigate(`/details/${item.id}`)}
                      className="flex h-[200px] cursor-pointer items-center justify-center"
                    >
                      <img
                        src={`https://store-api.softclub.tj/images/${item.image}`}
                        alt={item.productName}
                        className="max-h-[160px] object-contain transition group-hover:scale-105"
                      />
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleAddToCart(item.id)
                      }}
                      className="absolute bottom-0 left-0 w-full translate-y-full bg-black py-3 text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      Add To Cart
                    </button>
                  </div>

                  <div
                    onClick={() => navigate(`/details/${item.id}`)}
                    className="cursor-pointer pt-4"
                  >
                    <h3 className="line-clamp-2 text-base font-medium text-[#222222]">
                      {item.productName}
                    </h3>

                    <div className="mt-2 flex items-center gap-3">
                      <span className="font-semibold text-red-500">
                        ${item.hasDiscount ? item.discountPrice : item.price}
                      </span>

                      {item.hasDiscount && (
                        <span className="line-through text-gray-400">
                          ${item.price}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default Product