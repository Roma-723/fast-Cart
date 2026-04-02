import React, { useEffect, useState } from "react"
import TextField from "@mui/material/TextField"
import { API_IMAGE } from "../../utils/url"
import { useCartStore } from "../../store/cart/cart"

const TOKEN = "YOUR_TOKEN"
const CHAT_ID = "YOUR_CHAT_ID"

const Checkout = () => {
  const { dataCart, getCart, clearCart } = useCartStore()
  const cart = dataCart?.[0]

  useEffect(() => {
    getCart()
  }, [])

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    company: "",
    address: "",
    city: "",
    phone: "",
    email: "",
  })

  const [payment, setPayment] = useState("cash")
  const [coupon, setCoupon] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const clearForm = () => {
    setForm({
      firstName: "",
      lastName: "",
      company: "",
      address: "",
      city: "",
      phone: "",
      email: "",
    })
  }

  const total =
    (cart?.totalPrice || 0) - (cart?.totalDiscountPrice || 0)

  const handleSend = async () => {
    const text =
      `Order:\n\n` +
      `Name: ${form.firstName} ${form.lastName}\n` +
      `Phone: ${form.phone}\n` +
      `Address: ${form.address}\n\n` +
      `Products:\n` +
      `${cart?.productsInCart
        ?.map(
          (e) =>
            `- ${e.product.productName} (${e.quantity}) = $${e.product.hasDiscount ? e.product.discountPrice : e.product.price}`
        )
        .join("\n")}\n\n` +
      `Total: $${total}\n` +
      `Payment: ${payment}`

    await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: CHAT_ID, text }),
    })
  }

  const handlePlaceOrder = async () => {
    await handleSend()
    await clearCart()
    clearForm()
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex flex-col lg:flex-row gap-16">

        {/* LEFT */}
        <div className="flex-1">
          <h1 className="text-3xl font-semibold mb-6">
            Billing Details
          </h1>

         <div className="max-w-md p-6 rounded-2xl shadow space-y-4">
            <TextField name="firstName" value={form.firstName}  onChange={handleChange} sx={{ mt: 2 }} fullWidth  label="First name" />
            <TextField name="lastName" value={form.lastName} onChange={handleChange} sx={{ mt: 2 }} fullWidth label="Last name" />
            <TextField name="company" value={form.company} onChange={handleChange} sx={{ mt: 2 }} fullWidth label="Company name" />
            <TextField name="address" value={form.address} onChange={handleChange} sx={{ mt: 2 }} fullWidth label="Apartment, floor, etc." />
            <TextField name="city" value={form.city} onChange={handleChange} sx={{ mt: 2 }} fullWidth label="Town / City" />
            <TextField name="phone" value={form.phone} onChange={handleChange} sx={{ mt: 2 }} fullWidth label="Phone number" />
            <TextField name="email" value={form.email} onChange={handleChange} sx={{ mt: 2 }} fullWidth label="Email address" />
            <button onClick={handleSend} className="w-full bg-red-500 text-white py-2 rounded mt-4">
              Save information
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="w-full max-w-[420px] bg-white p-6 rounded-2xl shadow space-y-6">

          {/* PRODUCTS */}
          {cart?.productsInCart?.map((e) => (
            <div key={e.id} className="flex justify-between items-center">
              <div className="flex gap-3 items-center">
                <img
                  src={`${API_IMAGE}/${e.product.image}`}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <p className="text-sm">{e.product.productName}</p>
              </div>
              <p className="text-sm font-medium">
                ${e.product.hasDiscount ? e.product.discountPrice : e.product.price}
              </p>
            </div>
          ))}

          {/* TOTAL */}
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-500">
              <span>Subtotal:</span>
              <span>${cart?.totalPrice || 0}</span>
            </div>

            <div className="flex justify-between text-gray-500">
              <span>Shipping:</span>
              <span>Free</span>
            </div>

            <hr />

            <div className="flex justify-between font-semibold text-lg">
              <span>Total:</span>
              <span>${total}</span>
            </div>
          </div>

          {/* PAYMENT */}
          <div className="space-y-3">
            <label className="flex gap-3 items-center">
              <input
                type="radio"
                checked={payment === "bank"}
                onChange={() => setPayment("bank")}
                className="accent-red-500"
              />
              Bank
            </label>

            <label className="flex gap-3 items-center">
              <input
                type="radio"
                checked={payment === "cash"}
                onChange={() => setPayment("cash")}
                className="accent-red-500"
              />
              Cash on delivery
            </label>
          </div>

          {/* COUPON */}
          <div className="flex gap-3 bg-gray-100 p-3 rounded-xl">
            <input
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              placeholder="Coupon Code"
              className="flex-1 px-3 py-2 rounded-md border outline-none"
            />
            <button className="px-4 border border-red-500 text-red-500 rounded-md hover:bg-red-500 hover:text-white">
              Apply
            </button>
          </div>

          {/* BUTTON */}
          <button
            onClick={handlePlaceOrder}
            className="w-full bg-red-500  text-white py-3 rounded-md hover:bg-red-600"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  )
}

export default Checkout