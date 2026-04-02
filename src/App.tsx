import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Error from './pages/error/error'
import Layout from './pages/layout/layout'
import Home from './pages/home/home'
import Login from './pages/login/login'
import Signup from './pages/sign up/sign up'
import Wishlist from './pages/wishlist/wishlist'
import Product from './pages/product/product'
import Cart from './pages/cart/cart'
import Checkout from './pages/checkout/checkout'
import Details from './pages/details/details'
import Account from './pages/account/account'
import About from './pages/about/about'
import Contact from './pages/contact/contact'

const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      // errorElement: <Error />,
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: 'login',
          element: <Login />
        },
        {
          path: 'signup',
          element: <Signup />
        },
        {
          path: 'wishlist',
          element: <Wishlist />
        },
        {
          path: 'product',
          element: <Product />
        },
        {
          path: 'cart',
          element: <Cart />
        },
        {
          path: 'checkout',
          element: <Checkout />
        },
        {
          path: 'details/:id',
          element: <Details />
        },
        {
          path: 'account',
          element: <Account />
        },
        {
          path: 'about',
          element: <About />
        },
        {
          path: 'contact',
          element: <Contact />
        }
      ]
    }
  ])

  return <RouterProvider router={router} />
}

export default App