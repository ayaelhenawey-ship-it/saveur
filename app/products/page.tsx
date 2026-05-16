import Image from 'next/image';
import Link from 'next/link';
import { getProducts, categories } from '@/lib/data';
import ProductsFilter from '@/components/ProductsFilter';

interface PageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const { category } = await searchParams;
  const products = getProducts(category);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Our Medicines</h1>
      <p className="text-gray-500 text-sm mb-6">
        {products.length} products found{category ? ` in "${category}"` : ''}
      </p>

      <ProductsFilter categories={categories} activeCategory={category} />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <Link href={`/products/${product.id}`} key={product.id}>
            <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer h-full flex flex-col">
              <div className="flex items-center justify-center h-44 mb-4">
                <Image
                  src={product.image}
                  alt={product.title}
                  width={140}
                  height={140}
                  className="object-contain max-h-40"
                />
              </div>
              <h2 className="text-sm font-semibold text-gray-800 line-clamp-2 flex-1">
                {product.title}
              </h2>
              <div className="flex items-center justify-between mt-3">
                <p className="text-green-700 font-bold text-lg">${product.price}</p>
                <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full capitalize">
                  {product.category}
                </span>
              </div>
              <div className="flex items-center gap-1 mt-2">
                <span className="text-yellow-400 text-sm">★</span>
                <span className="text-xs text-gray-500">
                  {product.rating.rate} ({product.rating.count})
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}