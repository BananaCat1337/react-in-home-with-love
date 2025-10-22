import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { API } from '../api'

export default function ProductPage() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const all = await API.getProducts()
        const found = all.find(p => p.id === Number(id))
        setProduct(found)
      } catch (error) {
        console.error('Error loading product:', error)
      }
    }
    fetchProduct()
  }, [id])

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-600 text-xl font-medium">
        Загрузка товара...
      </div>
    )
  }

  const createMarkup = (htmlContent) => {
    return { __html: htmlContent }
  }

  return (
    <>
      <section className="relative h-[60vh] md:h-[70vh] lg:h-[80vh]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${product.image_banner})` }}
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 container mx-auto px-6 md:px-20 lg:px-32 h-full flex items-center">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight text-white mb-4">
              {product.name}
            </h1>

            <div
              className="text-gray-200 text-base md:text-lg max-w-xl mb-10"
              dangerouslySetInnerHTML={createMarkup(product.header)}
            />
            <div
              className="text-gray-200 text-lg md:text-xl max-w-xl mb-10"
              dangerouslySetInnerHTML={createMarkup(product.description)}
            />
            <button className="inline-flex items-center border border-white px-8 py-3 rounded-full text-white text-sm font-medium tracking-wide transition transform hover:scale-105 hover:bg-white hover:text-gray-900">
              ОФОРМИТЬ ЗАКАЗ
            </button>
          </div>
        </div>
      </section>

      <div className="border-t border-gray-300 pt-8 text-left w-full bg-white text-gray-900 px-4 md:px-20 pb-12">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl mb-3 underline">ОПИСАНИЕ</h2>
          <div dangerouslySetInnerHTML={createMarkup(product.extra_description)} />
          <button
            onClick={() => navigate(-1)}
            className="mt-10 bg-gray-800 hover:bg-gray-900 text-white text-sm py-3 px-8 font-medium tracking-wide transition"
          >
            НАЗАД
          </button>
        </div>
      </div>
    </>
  )
}