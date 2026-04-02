import React, { useEffect, useMemo, useState } from "react"
import logo from "../images/logo.png"
import { Link, Outlet } from "react-router-dom"
import {
  Heart,
  Menu,
  Search,
  ShoppingCart,
  LogOut,
} from "lucide-react"
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined"
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined"
import { useCartStore } from "../../store/cart/cart"
import { Toaster } from "react-hot-toast"
import { apiAuth } from "../../store/auth/auth"
import { User } from "lucide-react"

const Layout = () => {
  const [wishlistCount, setWishlistCount] = useState(0)
  const [isAuth, setIsAuth] = useState(false)
  const { dataCart, getCart } = useCartStore()

  const updateWishlistCount = () => {
    const data = localStorage.getItem("wishlist")
    const wishlist = data ? JSON.parse(data) : []
    setWishlistCount(wishlist.length)
  }

  const checkAuth = () => {
    const token = localStorage.getItem("token")
    setIsAuth(!!token)
  }

  useEffect(() => {
    updateWishlistCount()
    getCart()
    checkAuth()

    window.addEventListener("wishlistUpdated", updateWishlistCount)
    window.addEventListener("storage", checkAuth)

    return () => {
      window.removeEventListener("wishlistUpdated", updateWishlistCount)
      window.removeEventListener("storage", checkAuth)
    }
  }, [])

  const cartCount = useMemo(() => {
    return (
      dataCart?.[0]?.productsInCart?.reduce(
        (acc, item) => acc + item.quantity,
        0
      ) || 0
    )
  }, [dataCart])

  const handleLogout = () => {
    apiAuth.logout()
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Toaster position="top-right" />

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
                <Link
                  to="/wishlist" className="block rounded-xl p-2 transition hover:bg-gray-100">
                  <Heart size={24} />
                </Link>
                {wishlistCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
                    {wishlistCount}
                  </span>
                )}
              </div>
              <div className="relative">
                <Link  to="/cart" className="block rounded-xl p-2 transition hover:bg-gray-100">
                  <ShoppingCart size={24} />
                </Link>
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
                    {cartCount}
                  </span>
                )}
              </div>

              {isAuth && (
                <div className="relative group">
                  <button className="rounded-xl p-2 transition hover:bg-gray-100">
                    <DashboardOutlinedIcon />
                  </button>

                  <div className="invisible absolute right-0 top-full z-50 mt-2 w-48 rounded-2xl border border-gray-100 bg-white py-2 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100">
                    <Link
                      to="/"
                      className="flex items-center gap-3 px-4 py-3 text-sm transition hover:bg-gray-50"
                    >
                      <DashboardOutlinedIcon fontSize="small" />
                      Dashboard
                    </Link>

                    <Link
                      to="/account"
                      className="flex items-center gap-3 px-4 py-3 text-sm transition hover:bg-gray-50"
                    >
                      <PersonOutlineOutlinedIcon fontSize="small" />
                      Account
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-red-500 transition hover:bg-gray-50">
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="hidden items-center justify-between gap-6 lg:flex">
            <Link to="/" className="shrink-0">
              <img src={logo} alt="logo" className="h-12 object-contain" />
            </Link>

            <nav className="flex items-center gap-8 text-[15px] font-medium">
              <Link to="/" className="transition hover:text-red-500">
                Home
              </Link>
              <Link to="/contact" className="transition hover:text-red-500">
                Contact
              </Link>
              <Link to="/about" className="transition hover:text-red-500">
                About
              </Link>

              {!isAuth && (
                <Link to="/signup" className="transition hover:text-red-500">
                  Sign Up
                </Link>
              )}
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
                <Link
                  to="/wishlist"
                  className="block rounded-xl p-2 transition hover:bg-gray-100"
                >
                  <Heart size={22} />
                </Link>
                {wishlistCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
                    {wishlistCount}
                  </span>
                )}
              </div>
              
              <div className="relative">
                <Link
                  to="/cart"
                  className="block rounded-xl p-2 transition hover:bg-gray-100"
                >
                  <ShoppingCart size={22} />
                </Link>
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
                    {cartCount}
                  </span>
                )}
              </div>

              {isAuth && (
                <div className="relative group">
                  <button className="rounded-xl p-2 transition hover:bg-gray-100">
                    <User size={22} />
                  </button>

                  <div className="invisible absolute right-0 top-full z-50 mt-3 w-52 rounded-2xl border border-gray-100 bg-white py-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:opacity-100">
                    <Link to="/"
                      
                      className="flex items-center gap-3 px-4 py-3 text-sm transition hover:bg-gray-50"
                    >
                      <DashboardOutlinedIcon fontSize="small" />
                      Dashboard
                    </Link>

                    <Link
                      to="/account"
                      className="flex items-center gap-3 px-4 py-3 text-sm transition hover:bg-gray-50">
                      <PersonOutlineOutlinedIcon fontSize="small" />
                      Account
                    </Link>
          
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-red-500 transition hover:bg-gray-50"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>

            
          </div>

          <div className="mt-4 flex items-center gap-3 lg:hidden">
            <div className="flex w-full items-center rounded-2xl border border-gray-200 bg-gray-100 px-4 py-3">
              <input
                className="w-full bg-transparent text-sm outline-none"
                placeholder="Search..."
              />
              <Search size={18} className="text-gray-500" />
            </div>

            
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