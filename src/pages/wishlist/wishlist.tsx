import React, { useEffect, useState } from 'react'
import { Heart, Trash2 } from 'lucide-react'
import { getWishlist, removeFromWishlist, type WishlistItem } from '../../store/wishlist/wishlist'

const Wishlist = () => {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([])

  useEffect(() => {
    setWishlist(getWishlist())
  }, [])

  const handleDelete = (id: number) => {
    const updated = removeFromWishlist(id)
    setWishlist(updated)
  }

  return (
    <div className="py-8">
      <div className="mb-8 flex items-center gap-3">
        <Heart className="text-red-500" />
        <h1 className="text-2xl font-bold">My Wishlist</h1>
      </div>

      {wishlist.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {wishlist.map((item) => (
            <div key={item.id} className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <div className="flex h-[220px] items-center justify-center bg-[#f5f5f5] p-4">
                <img
                  src={`https://store-api.softclub.tj/images/${item.image}`}
                  alt={item.productName}
                  className="max-h-[180px] object-contain"
                />
              </div>

              <div className="p-4">
                <h2 className="line-clamp-2 text-base font-semibold">
                  {item.productName}
                </h2>

                <div className="mt-3 flex items-center gap-3">
                  <span className="font-semibold text-red-500">
                    ${item.hasDiscount ? item.discountPrice : item.price}
                  </span>

                  {item.hasDiscount && (
                    <span className="text-sm text-gray-400 line-through">
                      ${item.price}
                    </span>
                  )}
                </div>

                <button
                  onClick={() => handleDelete(item.id)}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-red-500 px-4 py-3 text-sm font-medium text-white transition hover:bg-red-600"
                >
                  <Trash2 size={18} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white text-center">
          <Heart size={40} className="mb-4 text-gray-300" />
          <h2 className="text-xl font-semibold">Wishlist холӣ аст</h2>
          <p className="mt-2 text-sm text-gray-500">
            Ҳоло ягон маҳсулот илова нашудааст
          </p>
        </div>
      )}
    </div>
  )
}

export default Wishlist