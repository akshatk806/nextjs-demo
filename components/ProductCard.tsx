'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface ProductCardProps {
    product: {
        _id: string;
        name: string;
        description: string;
        price: number;
        category: string;
        stock: number;
        imageUrl?: string;
    };
    onDelete?: () => void;
}

export default function ProductCard({ product, onDelete }: ProductCardProps) {
    const router = useRouter();
    const [deleting, setDeleting] = useState(false);

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this product?')) {
            return;
        }

        setDeleting(true);
        try {
            const response = await fetch(`/api/products/${product._id}`, {
                method: 'DELETE',
            });

            const data = await response.json();

            if (data.success) {
                if (onDelete) {
                    onDelete();
                } else {
                    router.refresh();
                }
            } else {
                alert('Failed to delete product');
            }
        } catch (error) {
            alert('Error deleting product');
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
            <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                {product.imageUrl ? (
                    <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="text-6xl">📦</div>
                )}
            </div>

            <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-800 line-clamp-1">
                        {product.name}
                    </h3>
                    <span className="text-lg font-bold text-blue-600">
                        ${product.price.toFixed(2)}
                    </span>
                </div>

                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {product.description}
                </p>

                <div className="flex justify-between items-center mb-4">
                    <span className="inline-block bg-purple-100 text-purple-800 text-xs px-3 py-1 rounded-full font-medium">
                        {product.category}
                    </span>
                    <span className={`text-sm font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                    </span>
                </div>

                <div className="flex gap-2">
                    <Link
                        href={`/products/${product._id}`}
                        className="flex-1 text-center bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                    >
                        View Details
                    </Link>

                    <Link
                        href={`/products/${product._id}/edit`}
                        className="bg-gray-200 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors text-sm font-medium"
                    >
                        Edit
                    </Link>

                    <button
                        onClick={handleDelete}
                        disabled={deleting}
                        className="bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 disabled:bg-red-300 transition-colors text-sm font-medium"
                    >
                        {deleting ? '...' : 'Delete'}
                    </button>
                </div>
            </div>
        </div>
    );
}
