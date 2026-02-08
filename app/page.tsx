import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center px-4">
      <main className="text-center max-w-4xl">
        <div className="mb-8">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">
            Welcome to Product Manager
          </h1>
          <p className="text-2xl text-gray-600 mb-8">
            A full-stack Next.js CRUD application with MongoDB
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-12 mb-8">
          <div className="text-8xl mb-6">🛍️</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Manage Your Products
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Create, read, update, and delete products with ease using our modern interface
          </p>

          <Link
            href="/products"
            className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-12 py-4 rounded-lg font-bold text-xl hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            View Products →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl mb-3">✨</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Modern UI</h3>
            <p className="text-gray-600">
              Beautiful, responsive design with Tailwind CSS
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Fast & Efficient</h3>
            <p className="text-gray-600">
              Built with Next.js 16 and optimized for performance
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl mb-3">🔒</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">MongoDB Backend</h3>
            <p className="text-gray-600">
              Secure and scalable database with Mongoose
            </p>
          </div>
        </div>

        <div className="mt-12 text-gray-500 text-sm">
          <p>Built with Next.js, TypeScript, MongoDB, and Tailwind CSS</p>
        </div>
      </main>
    </div>
  );
}
