import React from "react"
import aboutImg from "../images/img22.png"
import img19 from "../images/img19.png"
import img20 from "../images/img20.png"
import img21 from "../images/img21.png"
import {
  Store,
  DollarSign,
  ShoppingBag,
  BadgeDollarSign
} from "lucide-react"
import { FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa"
const About = () => {
  const stats = [
    {
      id: 1,
      value: "10.5k",
      title: "Sallers active our site",
      icon: Store,
      active: false,
    },
    {
      id: 2,
      value: "33k",
      title: "Mopnthly Productuct Sale",
      icon: DollarSign,
      active: true,
    },
    {
      id: 3,
      value: "45.5k",
      title: "Customer active in our site",
      icon: ShoppingBag,
      active: false,
    },
    {
      id: 4,
      value: "25k",
      title: "Anual gross sale in our site",
      icon: BadgeDollarSign,
      active: false,
    },
  ]

  const team = [
    {
      id: 1,
      name: "Tom Cruise",
      role: "Founder & Chairman",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80",
    },
    {
      id: 2,
      name: "Emma Watson",
      role: "Managing Director",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=700&q=80",
    },
    {
      id: 3,
      name: "Will Smith",
      role: "Product Designer",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=80",
    },
  ]

  return (
    <div>
      <section className="w-full py-10 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-sm text-gray-400">
            <span>Home</span>
            <span className="mx-2">/</span>
            <span className="text-gray-500">About</span>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="max-w-xl">
              <h1 className="mb-6 text-4xl font-semibold tracking-tight text-black md:text-5xl">
                Our Story
              </h1>

              <p className="mb-6 text-sm leading-7 text-gray-600 md:text-base">
                Launced in 2015, Exclusive is South Asia’s premier online shopping
                marketplace with an active presence in Bangladesh. Supported by
                wide range of tailored marketing, data and service solutions,
                Exclusive has 10,500 sellers and 300 brands and serves 3 millions
                customers across the region.
              </p>

              <p className="text-sm leading-7 text-gray-600 md:text-base">
                Exclusive has more than 1 Million products to offer, growing at a
                very fast. Exclusive offers a diverse assortment in categories
                ranging from consumer.
              </p>
            </div>

            <div className="w-full">
              <img
                src={aboutImg}
                alt="Our Story"
                className="h-full w-full rounded-md object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-10 md:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.id}
                className={`flex min-h-[220px] flex-col items-center justify-center rounded-md border px-6 text-center transition ${item.active
                    ? "border-red-500 bg-red-500 text-white shadow-lg"
                    : "border-gray-300 bg-white text-black"
                  }`}
              >
                <div
                  className={`mb-6 flex h-20 w-20 items-center justify-center rounded-full ${item.active ? "bg-red-300/40" : "bg-gray-300"
                    }`}
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-full ${item.active ? "bg-white text-black" : "bg-black text-white"
                      }`}
                  >
                    <Icon size={28} />
                  </div>
                </div>

                <h3 className="text-3xl font-bold">{item.value}</h3>
                <p className="mt-2 text-sm">{item.title}</p>
              </div>
            )
          })}
        </div>
      </section>
      <section className="w-full bg-white py-10 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((item) => (
              <div
                key={item.id}
                className="rounded-md p-4 transition hover:shadow-lg"
              >
                <div className="mb-5 overflow-hidden rounded-md bg-[#f5f5f5]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-[280px] w-full object-cover sm:h-[320px] md:h-[360px]"
                  />
                </div>

                <h3 className="text-2xl font-semibold">{item.name}</h3>
                <p className="mt-1 text-sm text-gray-600">{item.role}</p>

                <div className="mt-4 flex gap-4 text-black">
                  <FaTwitter className="cursor-pointer text-lg hover:text-red-500" />
                  <FaInstagram className="cursor-pointer text-lg hover:text-red-500" />
                  <FaLinkedin className="cursor-pointer text-lg hover:text-red-500" />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-center gap-3">
            <span className="h-3 w-3 rounded-full bg-gray-300"></span>
            <span className="h-3 w-3 rounded-full bg-gray-300"></span>
            <span className="h-3 w-3 rounded-full bg-red-500"></span>
            <span className="h-3 w-3 rounded-full bg-gray-300"></span>
            <span className="h-3 w-3 rounded-full bg-gray-300"></span>
          </div>
        </div>
      </section>
      <div className="mt-20 flex flex-col justify-around gap-10 lg:flex-row">
          <div>
            <img className="m-auto" src={img19} alt="" />
            <p className="mt-5 text-center text-2xl font-extrabold">FREE AND FAST DELIVERY</p>
            <p className="mt-3 text-center font-medium">Free delivery for all orders over $140</p>
          </div>

          <div>
            <img className="m-auto" src={img20} alt="" />
            <p className="mt-5 text-center text-2xl font-extrabold">24/7 CUSTOMER SERVICE</p>
            <p className="mt-3 text-center font-medium">Friendly 24/7 customer support</p>
          </div>

          <div>
            <img className="m-auto" src={img21} alt="" />
            <p className="mt-5 text-center text-2xl font-extrabold">MONEY BACK GUARANTEE</p>
            <p className="mt-3 text-center font-medium">We return money within 30 days</p>
          </div>
        </div>
    </div>
  )
}

export default About