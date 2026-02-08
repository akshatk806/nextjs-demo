'use client';

import { use, useEffect, useState } from 'react';
import ProductForm from '@/components/ProductForm';
import Link from 'next/link';

interface Product {
    _id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    stock: number;
    imageUrl?: string;
}

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await fetch(`/api/products/${id}`);
                const data = await response.json();

                if (data.success) {
                    setProduct(data.data);
                } else {
                    setError(data.error || 'Product not found');
                }
            } catch (err) {
                setError('Error loading product');
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600 text-lg">Loading product...</p>
                </div>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-8xl mb-6">❌</div>
                    <h2 className="text-3xl font-bold text-gray-700 mb-4">{error || 'Product not found'}</h2>
                    <Link
                        href="/products"
                        className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                    >
                        Back to Products
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <Link
                        href={`/products/${id}`}
                        className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-2 mb-4"
                    >
                        ← Back to Product
                    </Link>
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">
                        Edit Product
                    </h1>
                    <p className="text-gray-600">
                        Update the product information below
                    </p>
                </div>

                <div className="bg-white rounded-lg shadow-lg p-8">
                    <ProductForm initialData={product} isEdit={true} />
                </div>
            </div>
        </div>
    );
}
