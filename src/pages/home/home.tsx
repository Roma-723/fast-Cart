import React, { useEffect, useState } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination, Navigation } from "swiper/modules"
import {
  ArrowLeft,
  ArrowRight,
  Gamepad2,
  Heart,
  Eye,
  Smartphone,
  Monitor,
  Watch,
  Camera,
  Headphones,
} from "lucide-react"
import { useNavigate } from "react-router-dom"
import "swiper/css"
import "swiper/css/pagination"
import { useCartStore } from "../../store/cart/cart"

import img1 from "../images/img1.png"
import img3 from "../images/img3.png"
import img4 from "../images/img4.png"
import img14 from "../images/img14.png"
import img15 from "../images/img15.png"
import img16 from "../images/img16.png"
import img17 from "../images/img17.png"
import img19 from "../images/img19.png"
import img20 from "../images/img20.png"
import img21 from "../images/img21.png"
import speakerImg from "../images/img13.png"

import { useCategoryStore } from "../../store/category/category"
import { useProductStore } from "../../store/product/product"
import toast from "react-hot-toast"

const categoryList = [
  { id: 1, title: "Phones", icon: Smartphone, active: false },
  { id: 2, title: "Computers", icon: Monitor, active: false },
  { id: 3, title: "SmartWatch", icon: Watch, active: false },
  { id: 4, title: "Camera", icon: Camera, active: true },
  { id: 5, title: "HeadPhones", icon: Headphones, active: false },
  { id: 6, title: "Gaming", icon: Gamepad2, active: false },
]

interface WishlistItem {
  id: number
  productName: string
  image: string
  price: number
  discountPrice: number
  hasDiscount: boolean
}

const Home = () => {
  const { addToCart } = useCartStore()
  const navigate = useNavigate()

  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 23,
    minutes: 19,
    seconds: 56,
  })

  const [wishlist, setWishlist] = useState<WishlistItem[]>([])

  const { data, getCategories } = useCategoryStore()
  const { data: products, getProducts } = useProductStore()

  useEffect(() => {
    const targetDate = new Date()
    targetDate.setDate(targetDate.getDate() + 3)
    targetDate.setHours(23, 19, 56, 0)

    const interval = setInterval(() => {
      const now = new Date().getTime()
      const distance = targetDate.getTime() - now

      if (distance <= 0) {
        clearInterval(interval)
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        })
        return
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24))
      const hours = Math.floor((distance / (1000 * 60 * 60)) % 24)
      const minutes = Math.floor((distance / (1000 * 60)) % 60)
      const seconds = Math.floor((distance / 1000) % 60)

      setTimeLeft({ days, hours, minutes, seconds })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const getWishlistFromStorage = (): WishlistItem[] => {
    const data = localStorage.getItem("wishlist")
    return data ? JSON.parse(data) : []
  }

  const isWishlisted = (id: number) => {
    return wishlist.some((item) => item.id === id)
  }

  const handleGoToDetails = (id: number) => {
    navigate(`/details/${id}`)
  }

  const handleAddToCart = async (id: number) => {
    try {
      const result = await addToCart(id)
      if (result !== false) {
        toast.success("Product added to cart", {
          position: "top-center",
        })
      } else {
        toast.error("Product was not added", {
          position: "top-center",
        })
      }
    } catch {
      toast.error("Something went wrong", {
        position: "top-center",
      })
    }
  }

  const handleToggleWishlist = (item: WishlistItem) => {
    const existingWishlist = getWishlistFromStorage()
    const exists = existingWishlist.some((product) => product.id === item.id)

    let updatedWishlist: WishlistItem[] = []

    if (exists) {
      updatedWishlist = existingWishlist.filter(
        (product) => product.id !== item.id
      )

      toast("Removed from wishlist", {
        position: "top-center",
      })
    } else {
      updatedWishlist = [...existingWishlist, item]

      toast.success("Successfully added to wishlist", {
        position: "top-center",
      })
    }

    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist))
    setWishlist(updatedWishlist)
    window.dispatchEvent(new Event("wishlistUpdated"))
  }

  useEffect(() => {
    getCategories()
    getProducts()
    setWishlist(getWishlistFromStorage())
  }, [])

  const formatTime = (value: number) => String(value).padStart(2, "0")

  return (
    <div className="w-full">
      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="hidden w-[220px] border-r border-gray-200 pr-6 lg:block">
          {data?.map((item, i) => (
            <div key={i} className="flex items-center justify-between py-2">
              <p className="cursor-pointer text-[15px] transition hover:text-red-500">
                {item.categoryName}
              </p>
            </div>
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <Swiper
            pagination={{ clickable: true }}
            modules={[Pagination]}
            className="homeSwiper"
          >
            <SwiperSlide>
              <div className="relative h-[250px] overflow-hidden bg-black sm:h-[300px] lg:h-[344px]">
                <div className="absolute left-6 top-1/2 z-10 -translate-y-1/2 text-white sm:left-10">
                  <p className="mb-4 text-xs sm:text-sm">iPhone 14 Series</p>
                  <h1 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                    Up to 10% <br /> off Voucher
                  </h1>
                  <p className="mt-6 w-fit cursor-pointer border-b border-white text-sm sm:text-base">
                    Shop Now →
                  </p>
                </div>

                <img
                  src={img4}
                  alt="iphone banner"
                  className="absolute right-0 top-0 h-full max-w-[55%] object-contain"
                />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="relative h-[250px] overflow-hidden bg-black sm:h-[300px] lg:h-[344px]">
                <div className="absolute left-6 top-1/2 z-10 -translate-y-1/2 text-white sm:left-10">
                  <p className="mb-4 text-xs sm:text-sm">iPhone 17 Series</p>
                  <h1 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                    Up to 10% <br /> off Voucher
                  </h1>
                  <p className="mt-6 w-fit cursor-pointer border-b border-white text-sm sm:text-base">
                    Shop Now →
                  </p>
                </div>

                <img
                  src={img1}
                  alt="iphone banner"
                  className="absolute right-5 top-0 h-full max-w-[70%] object-cover"
                />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="relative h-[250px] overflow-hidden bg-black sm:h-[300px] lg:h-[344px]">
                <div className="absolute left-6 top-1/2 z-10 -translate-y-1/2 text-white sm:left-10">
                  <p className="mb-4 text-xs sm:text-sm">iPhone 14 Series</p>
                  <h1 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                    Up to 10% <br /> off Voucher
                  </h1>
                  <p className="mt-6 w-fit cursor-pointer border-b border-white text-sm sm:text-base">
                    Shop Now →
                  </p>
                </div>

                <img
                  src={img3}
                  alt="iphone banner"
                  className="absolute right-5 top-0 h-full max-w-[70%] object-cover"
                />
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>

      <section className="mt-16">
        <div className="mb-6 flex items-center gap-3">
          <div className="h-10 w-5 rounded bg-red-500"></div>
          <p className="text-sm font-semibold text-red-500">Today’s</p>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-14">
            <h2 className="text-4xl font-semibold text-black">Flash Sales</h2>

            <div className="flex items-end gap-4 sm:gap-6">
              <div>
                <p className="mb-1 text-xs font-medium text-black">Days</p>
                <h3 className="text-4xl font-bold tracking-wide">
                  {formatTime(timeLeft.days)}
                </h3>
              </div>

              <span className="mb-2 text-3xl font-bold text-red-400">:</span>

              <div>
                <p className="mb-1 text-xs font-medium text-black">Hours</p>
                <h3 className="text-4xl font-bold tracking-wide">
                  {formatTime(timeLeft.hours)}
                </h3>
              </div>

              <span className="mb-2 text-3xl font-bold text-red-400">:</span>

              <div>
                <p className="mb-1 text-xs font-medium text-black">Minutes</p>
                <h3 className="text-4xl font-bold tracking-wide">
                  {formatTime(timeLeft.minutes)}
                </h3>
              </div>

              <span className="mb-2 text-3xl font-bold text-red-400">:</span>

              <div>
                <p className="mb-1 text-xs font-medium text-black">Seconds</p>
                <h3 className="text-4xl font-bold tracking-wide">
                  {formatTime(timeLeft.seconds)}
                </h3>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-10 w-full">
          <div className="mb-6 flex items-center justify-end gap-3">
            <button className="flash-prev flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 transition hover:bg-gray-200">
              <ArrowLeft size={20} />
            </button>
            <button className="flash-next flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 transition hover:bg-gray-200">
              <ArrowRight size={20} />
            </button>
          </div>

          <Swiper
            modules={[Navigation]}
            navigation={{
              prevEl: ".flash-prev",
              nextEl: ".flash-next",
            }}
            spaceBetween={24}
            breakpoints={{
              0: { slidesPerView: 1.2 },
              480: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
            className="w-full"
          >
            {products?.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="w-full">
                  <div className="group relative overflow-hidden rounded-md bg-[#f5f5f5] px-4 py-4">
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
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-110 active:scale-95"
                      >
                        <Heart
                          size={18}
                          className={`transition ${
                            isWishlisted(item.id)
                              ? "scale-110 fill-red-500 text-red-500"
                              : "text-black"
                          }`}
                        />
                      </button>

                      <button
                        onClick={() => navigate(`/details/${item.id}`)}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-white"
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
                      className="absolute bottom-0 left-0 w-full translate-y-full bg-black py-3 text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      Add To Cart
                    </button>
                  </div>

                  <div
                    onClick={() => handleGoToDetails(item.id)}
                    className="cursor-pointer pt-4"
                  >
                    <h3 className="text-base font-medium">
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
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="mt-20 flex justify-center">
            <button
              onClick={() => navigate("/product")}
              className="m-auto rounded-md bg-red-500 px-6 py-3 font-medium text-white transition hover:bg-red-600"
            >
              View All Products
            </button>
          </div>
        </section>

        <section className="mt-16 border-b border-gray-200 pb-12">
          <div className="mb-8 flex items-center gap-4">
            <div className="h-10 w-5 rounded bg-red-500"></div>
            <p className="text-sm font-semibold text-red-500">Categories</p>
          </div>

          <div className="mb-10 flex items-center justify-between">
            <h2 className="text-4xl font-semibold text-black">
              Browse By Category
            </h2>

            <div className="flex items-center gap-3">
              <button className="category-prev flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 transition hover:bg-gray-200">
                <ArrowLeft size={20} />
              </button>
              <button className="category-next flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 transition hover:bg-gray-200">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          <Swiper
            modules={[Navigation]}
            navigation={{
              prevEl: ".category-prev",
              nextEl: ".category-next",
            }}
            spaceBetween={24}
            breakpoints={{
              0: { slidesPerView: 2 },
              480: { slidesPerView: 3 },
              768: { slidesPerView: 4 },
              1024: { slidesPerView: 6 },
            }}
          >
            {categoryList.map((item) => {
              const Icon = item.icon

              return (
                <SwiperSlide key={item.id}>
                  <div
                    className={`flex h-[145px] cursor-pointer flex-col items-center justify-center rounded border transition ${
                      item.active
                        ? "border-red-500 bg-red-500 text-white"
                        : "border-gray-300 bg-white text-black hover:border-red-400"
                    }`}
                  >
                    <Icon size={42} strokeWidth={1.7} />
                    <p className="mt-4 text-base font-medium">{item.title}</p>
                  </div>
                </SwiperSlide>
              )
            })}
          </Swiper>
        </section>

        <section className="mt-16 border-b border-gray-200 pb-16">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-10 w-5 rounded bg-red-500"></div>
            <p className="text-sm font-semibold text-red-500">This Month</p>
          </div>

          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-3xl font-semibold text-black sm:text-4xl">
              Best Selling Products
            </h2>

            <button className="w-fit rounded bg-red-500 px-12 py-4 text-sm font-medium text-white transition hover:bg-red-600">
              View All
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products?.map((item) => (
              <div key={item.id} className="w-full">
                <div className="group relative overflow-hidden rounded-md bg-[#f5f5f5] px-4 py-4">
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
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-110 active:scale-95"
                    >
                      <Heart
                        size={18}
                        className={`transition ${
                          isWishlisted(item.id)
                            ? "scale-110 fill-red-500 text-red-500"
                            : "text-black"
                        }`}
                      />
                    </button>

                    <button
                      onClick={() => navigate(`/details/${item.id}`)}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white"
                    >
                      <Eye size={18} />
                    </button>
                  </div>

                  <div
                    onClick={() => handleGoToDetails(item.id)}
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
                    className="absolute bottom-0 left-0 w-full translate-y-full bg-black py-3 text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    Add To Cart
                  </button>
                </div>

                <div
                  onClick={() => navigate(`/details/${item.id}`)}
                  className="cursor-pointer pt-4"
                >
                  <h3 className="text-base font-medium">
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
        </section>

        <section className="mt-16">
          <div className="grid items-center gap-8 rounded-xl bg-black px-8 py-10 lg:grid-cols-2 lg:px-14 lg:py-12">
            <div>
              <p className="mb-6 text-sm font-semibold text-green-400">
                Categories
              </p>

              <h2 className="max-w-[430px] text-4xl font-semibold leading-tight text-white lg:text-5xl">
                Enhance Your <br /> Music Experience
              </h2>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full bg-white text-black">
                  <span className="text-base font-bold">23</span>
                  <span className="text-[10px]">Hours</span>
                </div>

                <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full bg-white text-black">
                  <span className="text-base font-bold">05</span>
                  <span className="text-[10px]">Days</span>
                </div>

                <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full bg-white text-black">
                  <span className="text-base font-bold">59</span>
                  <span className="text-[10px]">Minutes</span>
                </div>

                <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full bg-white text-black">
                  <span className="text-base font-bold">35</span>
                  <span className="text-[10px]">Seconds</span>
                </div>
              </div>

              <button className="mt-10 rounded-md bg-green-400 px-10 py-4 text-sm font-semibold text-black transition hover:bg-green-500">
                Buy Now!
              </button>
            </div>

            <div className="flex justify-center lg:justify-end">
              <img
                src={speakerImg}
                alt="speaker"
                className="w-full max-w-[520px] object-contain"
              />
            </div>
          </div>
        </section>

        <div className="mb-6 mt-15 flex items-center gap-4">
          <div className="h-10 w-5 rounded bg-red-500"></div>
          <p className="text-sm font-semibold text-red-500">Our Products</p>
        </div>

        <p className="text-3xl font-bold">Explore Our Products</p>

        <div className="mt-15 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products?.map((item) => (
            <div key={item.id} className="w-full">
              <div className="group relative overflow-hidden rounded-md bg-[#f5f5f5] px-4 py-4">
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
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-110 active:scale-95"
                  >
                    <Heart
                      size={18}
                      className={`transition ${
                        isWishlisted(item.id)
                          ? "scale-110 fill-red-500 text-red-500"
                          : "text-black"
                      }`}
                    />
                  </button>

                  <button
                    onClick={() => navigate(`/details/${item.id}`)}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white"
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
                  className="absolute bottom-0 left-0 w-full translate-y-full bg-black py-3 text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100"
                >
                  Add To Cart
                </button>
              </div>

              <div
                onClick={() => navigate(`/details/${item.id}`)}
                className="cursor-pointer pt-4"
              >
                <h3 className="text-base font-medium">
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

        <div className="mb-6 mt-15 flex items-center gap-4">
          <div className="h-10 w-5 rounded bg-red-500"></div>
          <p className="text-sm font-semibold text-red-500">Featured</p>
        </div>

        <section className="w-full bg-white px-4 py-8 md:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-6 text-2xl font-bold text-black md:text-3xl">
              New Arrival
            </h2>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="relative min-h-[500px] overflow-hidden rounded-2xl bg-black">
                <img
                  src={img14}
                  alt="PlayStation 5"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-6 left-6 z-10 max-w-[260px] text-white">
                  <h3 className="mb-2 text-2xl font-semibold">PlayStation 5</h3>
                  <p className="mb-4 text-sm text-white/80">
                    Black and White version of the PS5 coming out on sale.
                  </p>
                  <button className="border-b border-white pb-1 text-sm font-medium">
                    Shop Now
                  </button>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="relative min-h-[240px] overflow-hidden rounded-2xl bg-black">
                  <img
                    src={img15}
                    alt="Women’s Collections"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
                  <div className="absolute left-6 top-1/2 z-10 -translate-y-1/2 max-w-[260px] text-white">
                    <h3 className="mb-2 text-2xl font-semibold">
                      Women’s Collections
                    </h3>
                    <p className="mb-4 text-sm text-white/80">
                      Featured woman collections that give you another vibe.
                    </p>
                    <button className="border-b border-white pb-1 text-sm font-medium">
                      Shop Now
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="relative min-h-[240px] overflow-hidden rounded-2xl bg-black">
                    <img
                      src={img17}
                      alt="Speakers"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    <div className="absolute bottom-6 left-6 z-10 max-w-[180px] text-white">
                      <h3 className="mb-2 text-2xl font-semibold">Speakers</h3>
                      <p className="mb-4 text-sm text-white/80">
                        Amazon wireless speakers
                      </p>
                      <button className="border-b border-white pb-1 text-sm font-medium">
                        Shop Now
                      </button>
                    </div>
                  </div>

                  <div className="relative min-h-[240px] overflow-hidden rounded-2xl bg-black">
                    <img
                      src={img16}
                      alt="Perfume"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    <div className="absolute bottom-6 left-6 z-10 max-w-[180px] text-white">
                      <h3 className="mb-2 text-2xl font-semibold">Perfume</h3>
                      <p className="mb-4 text-sm text-white/80">
                        GUCCI INTENSE OUD EDP
                      </p>
                      <button className="border-b border-white pb-1 text-sm font-medium">
                        Shop Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-20 flex flex-col justify-around gap-10 lg:flex-row">
          <div>
            <img className="m-auto" src={img19} alt="" />
            <p className="mt-5 text-center text-2xl font-extrabold">
              FREE AND FAST DELIVERY
            </p>
            <p className="mt-3 text-center font-medium">
              Free delivery for all orders over $140
            </p>
          </div>

          <div>
            <img className="m-auto" src={img20} alt="" />
            <p className="mt-5 text-center text-2xl font-extrabold">
              24/7 CUSTOMER SERVICE
            </p>
            <p className="mt-3 text-center font-medium">
              Friendly 24/7 customer support
            </p>
          </div>

          <div>
            <img className="m-auto" src={img21} alt="" />
            <p className="mt-5 text-center text-2xl font-extrabold">
              MONEY BACK GUARANTEE
            </p>
            <p className="mt-3 text-center font-medium">
              We return money within 30 days
            </p>
          </div>
        </div>
      </section>

      <style>{`
        .homeSwiper .swiper-pagination {
          bottom: 14px !important;
        }

        .homeSwiper .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background: #9ca3af;
          opacity: 1;
        }

        .homeSwiper .swiper-pagination-bullet-active {
          background: #ef4444;
          border: 2px solid white;
        }
      `}</style>
    </div>
  )
}

export default Home