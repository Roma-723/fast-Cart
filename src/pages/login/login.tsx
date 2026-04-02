import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import { apiAuth } from "../../store/auth/auth"

const Login = () => {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    try {
      setLoading(true)

      const res = await apiAuth.login({
        userName: email,
        password,
      })

      if (res?.statusCode === 200) {
        window.dispatchEvent(new Event("storage"))
        navigate("/")
      }
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <div className="w-[320px]">
        <h1 className="text-[32px] font-bold leading-tight tracking-tight text-[#1A1A1A]">
          Log in to Exclusive
        </h1>
        <p className="mt-2 text-[15px] text-[#777777]">Enter your details below</p>

        <div className="mt-10 flex flex-col gap-5">
          <fieldset className="group h-[52px] rounded border border-[#CCCCCC] px-3 pb-0 pt-0 focus-within:border-[#1A1A1A]">
            <legend className="px-1 text-[11px] leading-none text-[#999999]">
              Email or phone number
            </legend>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-[32px] w-full bg-transparent text-[14px] text-[#1A1A1A] outline-none"
            />
          </fieldset>

          <fieldset className="group relative h-[52px] rounded border border-[#CCCCCC] px-3 pb-0 pt-0 focus-within:border-[#1A1A1A]">
            <legend className="px-1 text-[11px] leading-none text-[#999999]">
              Password
            </legend>
            <div className="flex h-[32px] items-center">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-full w-full bg-transparent pr-8 text-[14px] text-[#1A1A1A] outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-[30%] cursor-pointer text-[#999999]"
              >
                {showPassword ? (
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </fieldset>
        </div>

        <a href="#" className="mt-6 block text-center text-[14px] text-[#DB4444]">
          Forget Password?
        </a>

        <button
          onClick={handleLogin}
          disabled={loading}
          className="mt-5 h-[50px] w-full cursor-pointer rounded-[4px] bg-[#DB4444] text-[16px] font-medium text-white transition-colors hover:bg-[#c93c3c] disabled:opacity-50"
        >
          {loading ? "Loading..." : "Log In"}
        </button>
      </div>
    </div>
  )
}

export default Login