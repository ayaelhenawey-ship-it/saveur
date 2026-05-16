'use client';

import { useRouter, usePathname } from 'next/navigation';

interface ProductsFilterProps {
  categories: string[];
  activeCategory?: string;
}

export default function ProductsFilter({ categories, activeCategory }: ProductsFilterProps) {
  const router = useRouter();
  const pathname = usePathname();

  function handleFilter(category: string) {
    const params = new URLSearchParams();
    if (category !== 'all') params.set('category', category);
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {['all', ...categories].map((cat) => {
        const isActive = cat === 'all' ? !activeCategory : activeCategory === cat;
        return (
          <button
            key={cat}
            onClick={() => handleFilter(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-colors border ${
              isActive
                ? 'bg-green-700 text-white border-green-700'
                : 'bg-white text-gray-600 border-gray-300 hover:border-green-700 hover:text-green-700'
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
