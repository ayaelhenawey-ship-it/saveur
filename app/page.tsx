import Image from 'next/image';
import Link from 'next/link';
import { getFeaturedProducts } from '@/lib/data';

export default function HomePage() {
  const products = getFeaturedProducts();

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-green-700 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Your Health, Our Priority 💊</h1>
          <p className="text-green-100 text-lg mb-8">
            Browse hundreds of medicines and health products delivered to your door.
          </p>
          <Link
            href="/products"
            className="inline-block bg-white text-green-700 font-bold px-8 py-3 rounded-full hover:bg-green-50 transition text-lg"
          >
            Shop Now →
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { icon: '🚚', title: 'Fast Delivery', desc: 'Get your medicines within 24 hours' },
            { icon: '🔒', title: 'Secure Payment', desc: 'Your data is fully encrypted' },
            { icon: '👨‍⚕️', title: 'Expert Advice', desc: 'Consult our pharmacists anytime' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="text-4xl mb-3">{icon}</div>
              <h3 className="font-bold text-lg text-gray-800 mb-1">{title}</h3>
              <p className="text-gray-500 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-800">Featured Products</h2>
            <Link href="/products" className="text-green-700 font-medium hover:underline text-sm">
              View all →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link href={`/products/${product.id}`} key={product.id}>
                <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer h-full flex flex-col">
                  <div className="flex items-center justify-center h-40 mb-4">
                    <Image
                      src={product.image}
                      alt={product.title}
                      width={120}
                      height={120}
                      className="object-contain max-h-36"
                    />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 flex-1">
                    {product.title}
                  </h3>
                  <p className="text-green-700 font-bold mt-2">${product.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}