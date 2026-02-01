'use client'

import { useMemo, useState, useEffect } from 'react'
import { ShoppingCart } from 'lucide-react'
import { products, Product } from '@/data/products'

type CategoryFilter = 'All' | 'Cards' | 'Blind Box' | 'Figures'

interface CartItem {
  productId: string
  quantity: number
}

const CART_STORAGE_KEY = 'anime-shop-cart'

const formatVnd = (value: number) =>
  new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(value)

const readCartFromSession = (): CartItem[] => {
  if (typeof window === 'undefined') return []

  try {
    const raw = sessionStorage.getItem(CART_STORAGE_KEY)
    if (!raw) return []

    const parsed = JSON.parse(raw) as CartItem[]
    if (!Array.isArray(parsed)) return []

    console.log('Cart loaded from sessionStorage:', parsed)
    return parsed
  } catch (error) {
    console.log('Failed to read cart from sessionStorage:', error)
    return []
  }
}

const writeCartToSession = (items: CartItem[]) => {
  try {
    sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    console.log('Cart saved to sessionStorage:', items)
  } catch (error) {
    console.log('Failed to save cart to sessionStorage:', error)
  }
}

export default function Home() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('All')
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  useEffect(() => {
    // We read sessionStorage on the client because it is a browser-only API.
    setCartItems(readCartFromSession())
  }, [])

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return products
    return products.filter((product) => product.category === selectedCategory)
  }, [selectedCategory])

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  const handleAddToCart = (product: Product) => {
    console.log('Add to cart clicked:', product)

    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.productId === product.id
      )

      let nextItems: CartItem[]

      if (existingItem) {
        nextItems = prevItems.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      } else {
        nextItems = [...prevItems, { productId: product.id, quantity: 1 }]
      }

      writeCartToSession(nextItems)
      return nextItems
    })
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xl font-semibold text-white">Anime Shop</p>
            <p className="text-sm text-slate-400">Trading Cards & Figures</p>
          </div>
          <div className="flex items-center gap-3 rounded-full border border-slate-700 px-4 py-2">
            <ShoppingCart className="h-5 w-5 text-slate-200" />
            <span className="text-sm text-slate-200">Cart</span>
            <span className="rounded-full bg-amber-400 px-2 py-0.5 text-xs font-semibold text-slate-900">
              {cartCount}
            </span>
          </div>
        </div>
      </nav>

      <section className="mx-auto w-full max-w-6xl px-6 py-8">
        <div className="flex flex-wrap gap-3">
          {(['All', 'Cards', 'Blind Box', 'Figures'] as CategoryFilter[]).map(
            (category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  selectedCategory === category
                    ? 'border-amber-400 bg-amber-400 text-slate-900'
                    : 'border-slate-700 bg-slate-900 text-slate-200 hover:border-amber-400'
                }`}
              >
                {category}
              </button>
            )
          )}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900"
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-56 w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-slate-950/90 px-3 py-1 text-xs font-semibold text-amber-200">
                  {product.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {product.description}
                  </p>
                </div>
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span className="font-semibold text-amber-300">
                    {formatVnd(product.price)}
                  </span>
                  <span>{product.stock} in stock</span>
                </div>
                <button
                  onClick={() => handleAddToCart(product)}
                  className="mt-auto rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-amber-300"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
