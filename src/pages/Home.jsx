import React, { useEffect, useState } from 'react'
import { API } from '../api'
import { useNavigate } from 'react-router-dom'

export default function EquipmentSection() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [showAll, setShowAll] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true)
            try {
                const resp = await API.getProducts()
                setProducts(resp)
            } catch (error) {
                console.error('Error loading products:', error)
            } finally {
                setLoading(false)
            }
        }
        fetchProducts()
    }, [])

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen text-gray-600 text-xl font-medium">
                Загрузка...
            </div>
        )
    }

    console.log(products);
    

    const visibleProducts = showAll ? products : products.slice(0, 6)

    return (
        <section className="flex flex-col items-center justify-center text-center bg-white py-16">
            <h2 className="text-2xl font-semibold mb-10 tracking-wide">ОБОРУДОВАНИЕ</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
                {visibleProducts.map((item) => (
                    <div
                        key={item.id}
                        className="flex flex-col bg-white border border-gray-200 shadow-sm w-[340px] transition-transform hover:-translate-y-1"
                    >
                        <img
                            src={item.image_card}
                            alt={item.image_card_alt || item.name}
                            className="w-full h-56 object-contain bg-gray-50"
                        />
                        <div className="flex flex-col flex-1 justify-between p-6">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.name}</h3>
                                {item.sub_header && (
                                    <p
                                        className="text-sm text-gray-600"
                                        dangerouslySetInnerHTML={{ __html: item.sub_header }}
                                    />
                                )}
                            </div>
                            <button
                                onClick={() => navigate(`/product/${item.id}`)}
                                className="mt-6 w-full bg-gray-800 hover:bg-gray-900 text-white text-sm py-3 font-medium tracking-wide transition"
                            >
                                ОСТАВИТЬ ЗАЯВКУ
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {products.length > 8 && (
                <button
                    onClick={() => setShowAll(!showAll)}
                    className="mt-12 w-full border border-gray-400 text-gray-800 text-sm py-3 px-8 tracking-wide hover:bg-gray-100 transition"
                >
                    {showAll ? 'СКРЫТЬ' : 'СМОТРЕТЬ ВСЕ'}
                </button>
            )}
        </section>
    )
}