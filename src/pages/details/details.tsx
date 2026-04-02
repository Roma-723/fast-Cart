import React, { useEffect, useState } from 'react'
import { Heart, RotateCcw, Star, Truck } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { useProductStore } from '../../store/product/product'

const Details = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const { productById, getById, loading } = useProductStore()
  const [mainImage, setMainImage] = useState('')
  const [count, setCount] = useState(2)
  const [selectedSize, setSelectedSize] = useState('M')
  const [selectedColor, setSelectedColor] = useState('red')

  useEffect(() => {
    if (id) {
      getById(+id)
    }
  }, [id, getById])

  useEffect(() => {
    if (productById?.images?.length) {
      setMainImage(productById.images[0].images)
    }
  }, [productById])

  const getColorValue = (color?: string) => {
    if (!color) return '#e07575'
    if (color.startsWith('%')) return `#${color.slice(1)}`
    return color.toLowerCase()
  }

  const getWishlistFromStorage = () => {
    const data = localStorage.getItem('wishlist')
    return data ? JSON.parse(data) : []
  }

  const handleAddToWishlist = () => {
    if (!productById) return

    const existingWishlist = getWishlistFromStorage()
    const exists = existingWishlist.some((item: any) => item.id === productById.id)

    let updatedWishlist = []

    if (exists) {
      updatedWishlist = existingWishlist
    } else {
      updatedWishlist = [
        ...existingWishlist,
        {
          id: productById.id,
          productName: productById.productName,
          image: productById.images?.[0]?.images || '',
          price: productById.price,
          discountPrice: productById.discountPrice,
          hasDiscount: productById.hasDiscount,
          color: productById.color,
          brand: productById.brand,
        },
      ]
    }

    localStorage.setItem('wishlist', JSON.stringify(updatedWishlist))
    window.dispatchEvent(new Event('wishlistUpdated'))
    navigate('/wishlist')
  }

  if (loading) {
    return (
      <div className="flex min-h-[500px] items-center justify-center text-xl font-medium">
        Loading...
      </div>
    )
  }

  if (!productById) {
    return (
      <div className="flex min-h-[500px] items-center justify-center text-xl font-medium">
        Product not found
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
      <p className="mb-8 text-sm text-gray-400">
        Account <span className="mx-2">/</span> Gaming <span className="mx-2">/</span>
        <span className="text-gray-800">{productById.productName}</span>
      </p>

      <div className="grid gap-8 lg:grid-cols-[120px_1fr_420px]">
        <div className="flex gap-4 lg:flex-col">
          {productById.images?.map((img) => (
            <button
              key={img.id}
              onClick={() => setMainImage(img.images)}
              className={`flex h-[110px] w-[110px] items-center justify-center rounded bg-[#f5f5f5] p-3 transition lg:w-full ${
                mainImage === img.images ? 'ring-2 ring-red-500' : ''
              }`}
            >
              <img
                src={`https://store-api.softclub.tj/images/${img.images}`}
                alt={productById.productName}
                className="h-full w-full object-contain"
              />
            </button>
          ))}
        </div>

        <div className="flex min-h-[600px] items-center justify-center rounded bg-[#f5f5f5] p-8">
          <img
            src={`https://store-api.softclub.tj/images/${mainImage}`}
            alt={productById.productName}
            className="max-h-[500px] w-full object-contain"
          />
        </div>

        <div className="flex flex-col">
          <h1 className="text-[30px] font-semibold leading-tight text-black">
            {productById.productName}
          </h1>

          <div className="mt-4 flex items-center gap-3">
            <div className="flex items-center gap-1 text-[#ffad33]">
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} className="text-gray-300" fill="currentColor" />
            </div>

            <p className="text-sm text-gray-400">(150 Reviews)</p>
            <span className="text-gray-300">|</span>
            <p className="text-sm text-green-500">
              {productById.quantity > 0 ? 'In Stock' : 'Out of Stock'}
            </p>
          </div>

          <p className="mt-5 text-3xl font-medium text-black">
            ${productById.hasDiscount ? productById.discountPrice : productById.price}
          </p>

          <p className="mt-4 border-b border-gray-300 pb-6 text-sm leading-6 text-gray-500">
            {productById.description}
          </p>

          <div className="mt-6 flex items-center gap-4">
            <p className="text-xl font-medium text-black">Colours:</p>

            <button
              onClick={() => setSelectedColor('default')}
              className={`h-5 w-5 rounded-full border-2 ${
                selectedColor === 'default' ? 'border-black' : 'border-transparent'
              } bg-[#a0bce0]`}
            />

            <button
              onClick={() => setSelectedColor('red')}
              className={`h-5 w-5 rounded-full border-2 ${
                selectedColor === 'red' ? 'border-black' : 'border-transparent'
              }`}
              style={{ backgroundColor: getColorValue(productById.color) }}
            />
          </div>

          <div className="mt-6 flex items-center gap-4">
            <p className="text-xl font-medium text-black">Size:</p>

            <div className="flex items-center gap-3">
              {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`flex h-8 min-w-[36px] items-center justify-center rounded border px-2 text-xs font-medium transition ${
                    selectedSize === size
                      ? 'border-red-500 bg-red-500 text-white'
                      : 'border-gray-300 bg-white text-black'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex h-[44px] items-center overflow-hidden rounded border border-gray-300">
              <button
                onClick={() => setCount(count > 1 ? count - 1 : 1)}
                className="flex h-full w-12 items-center justify-center text-2xl text-black transition hover:bg-gray-100"
              >
                -
              </button>

              <div className="flex h-full w-16 items-center justify-center border-x border-gray-300 text-base font-medium">
                {count}
              </div>

              <button
                onClick={() => setCount(count + 1)}
                className="flex h-full w-12 items-center justify-center bg-red-500 text-2xl text-white transition hover:bg-red-600"
              >
                +
              </button>
            </div>

            <button className="flex h-[44px] flex-1 items-center justify-center rounded bg-red-500 px-8 text-sm font-medium text-white transition hover:bg-red-600">
              Buy Now
            </button>

            <button
              onClick={handleAddToWishlist}
              className="flex h-[44px] w-[44px] items-center justify-center rounded border border-gray-300 bg-white text-black transition hover:bg-gray-50"
            >
              <Heart size={19} />
            </button>
          </div>

          <div className="mt-10 overflow-hidden rounded border border-gray-300">
            <div className="flex items-start gap-4 border-b border-gray-300 px-4 py-5">
              <Truck size={28} className="mt-1 text-black" />
              <div>
                <h3 className="text-base font-semibold text-black">
                  Free Delivery
                </h3>
                <p className="mt-1 text-xs font-medium text-black underline">
                  Enter your postal code for Delivery Availability
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 px-4 py-5">
              <RotateCcw size={28} className="mt-1 text-black" />
              <div>
                <h3 className="text-base font-semibold text-black">
                  Return Delivery
                </h3>
                <p className="mt-1 text-xs text-black">
                  Free 30 Days Delivery Returns.{' '}
                  <span className="font-medium underline">Details</span>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-2 text-sm text-gray-600">
            <p>
              <span className="font-semibold text-black">Brand:</span> {productById.brand}
            </p>
            <p>
              <span className="font-semibold text-black">Code:</span> {productById.code}
            </p>
            <p>
              <span className="font-semibold text-black">Weight:</span> {productById.weight}
            </p>
            <p>
              <span className="font-semibold text-black">Quantity:</span> {productById.quantity}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Details