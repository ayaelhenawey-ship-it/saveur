import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types/product';

async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  return res.json();
}

export default async function ProductDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <Link href="/products" className="text-green-700 hover:underline mb-8 inline-block font-medium">
        ← Back to Medicines
      </Link>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 flex flex-col md:flex-row gap-10">
        {/* Image */}
        <div className="w-full md:w-1/2 flex items-center justify-center bg-gray-50 rounded-xl p-8 min-h-72">
          <Image
            src={product.image}
            alt={product.title}
            width={280}
            height={280}
            className="object-contain max-h-64"
          />
        </div>

        {/* Details */}
        <div className="w-full md:w-1/2 flex flex-col justify-center">
          <span className="inline-block px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium w-fit mb-4 capitalize">
            {product.category}
          </span>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">{product.title}</h1>

          <div className="flex items-center gap-2 mb-4">
            <span className="text-yellow-400">★</span>
            <span className="font-semibold text-gray-800">{product.rating.rate}</span>
            <span className="text-gray-400 text-sm">({product.rating.count} reviews)</span>
          </div>

          <p className="text-3xl font-bold text-green-700 mb-6">${product.price}</p>

          <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>

          <button className="bg-green-700 hover:bg-green-800 text-white py-3 px-8 rounded-xl font-semibold text-lg transition w-full md:w-auto">
            Add to Cart 🛒
          </button>
        </div>
      </div>
    </div>
  );
}
