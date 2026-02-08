import ProductForm from '@/components/ProductForm';
import Link from 'next/link';

export default function NewProductPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <Link
                        href="/products"
                        className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-2 mb-4"
                    >
                        ← Back to Products
                    </Link>
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">
                        Create New Product
                    </h1>
                    <p className="text-gray-600">
                        Fill in the details below to add a new product to your catalog
                    </p>
                </div>

                <div className="bg-white rounded-lg shadow-lg p-8">
                    <ProductForm />
                </div>
            </div>
        </div>
    );
}
