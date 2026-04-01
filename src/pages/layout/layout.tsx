import React, { useEffect, useState } from 'react'
import logo from "../images/logo.png"
import { Link, Outlet } from 'react-router-dom'
import { Heart, Menu, Search, ShoppingCart, User } from 'lucide-react'

const Layout = () => {
  const [wishlistCount, setWishlistCount] = useState(0)

  const updateWishlistCount = () => {
    const data = localStorage.getItem('wishlist')
    const wishlist = data ? JSON.parse(data) : []
    setWishlistCount(wishlist.length)
  }

  useEffect(() => {
    updateWishlistCount()

    window.addEventListener('wishlistUpdated', updateWishlistCount)

    return () => {
      window.removeEventListener('wishlistUpdated', updateWishlistCount)
    }
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex items-center justify-between lg:hidden">
            <button className="rounded-xl p-2 transition hover:bg-gray-100">
              <Menu size={28} />
            </button>

            <Link to="/" className="flex items-center">
              <img src={logo} alt="logo" className="h-10 object-contain" />
            </Link>

            <div className="flex items-center gap-2">
              <div className="relative">
                <Link to="/wishlist" className="rounded-xl p-2 transition hover:bg-gray-100 block">
                  <Heart size={24} />
                </Link>
                {wishlistCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
                    {wishlistCount}
                  </span>
                )}
              </div>

              <button className="rounded-xl p-2 transition hover:bg-gray-100">
                <ShoppingCart size={24} />
              </button>
              <button className="rounded-xl p-2 transition hover:bg-gray-100">
                <User size={24} />
              </button>
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-between gap-6">
            <Link to="/" className="shrink-0">
              <img src={logo} alt="logo" className="h-12 object-contain" />
            </Link>

            <nav className="flex items-center gap-8 text-[15px] font-medium">
              <Link to="/" className="transition hover:text-red-500">Home</Link>
              <Link to="/contact" className="transition hover:text-red-500">Contact</Link>
              <Link to="/about" className="transition hover:text-red-500">About</Link>
              <Link to="/signup" className="transition hover:text-red-500">Sign Up</Link>
            </nav>

            <div className="flex max-w-md flex-1 items-center rounded-2xl border border-gray-200 bg-gray-100 px-4 py-3">
              <input
                className="w-full bg-transparent text-sm outline-none"
                placeholder="What are you looking for?"
              />
              <Search size={18} className="text-gray-500" />
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <Link to="/wishlist" className="rounded-xl p-2 transition hover:bg-gray-100 block">
                  <Heart size={22} />
                </Link>
                {wishlistCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
                    {wishlistCount}
                  </span>
                )}
              </div>

              <button className="rounded-xl p-2 transition hover:bg-gray-100">
                <ShoppingCart size={22} />
              </button>
              <button className="rounded-xl p-2 transition hover:bg-gray-100">
                <User size={22} />
              </button>
            </div>

            <select
              name="language"
              id="language"
              className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-red-400"
            >
              <option value="en">ENG</option>
              <option value="tj">TJK</option>
              <option value="ru">RU</option>
            </select>
          </div>

          <div className="mt-4 flex items-center gap-3 lg:hidden">
            <div className="flex w-full items-center rounded-2xl border border-gray-200 bg-gray-100 px-4 py-3">
              <input
                className="w-full bg-transparent text-sm outline-none"
                placeholder="Search..."
              />
              <Search size={18} className="text-gray-500" />
            </div>

            <select
              name="language-mobile"
              id="language-mobile"
              className="rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none"
            >
              <option value="en">ENG</option>
              <option value="tj">TJK</option>
              <option value="ru">RU</option>
            </select>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout