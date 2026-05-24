'use client';

import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { products, categories, Category } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import { TreePine, Sparkles, Sun, Cable, Layers, TreeDeciduous } from 'lucide-react';

type ActiveCategory = 'all' | Category;

const categoryIcons: Record<Category, React.ReactNode> = {
  christmas: <TreePine className="w-4 h-4" />,
  string: <Sparkles className="w-4 h-4" />,
  solar: <Sun className="w-4 h-4" />,
  rope: <Cable className="w-4 h-4" />,
  curtain: <Layers className="w-4 h-4" />,
  outdoor: <TreeDeciduous className="w-4 h-4" />,
};

export default function ProductsPage() {
  const { t } = useI18n();
  const [activeCategory, setActiveCategory] = useState<ActiveCategory>('all');

  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
            {t('products.title')}
          </h1>
          <p className="mt-3 text-center text-gray-500 text-base md:text-lg max-w-2xl mx-auto">
            {t('products.subtitle')}
          </p>
        </div>
      </section>

      {/* Sticky Category Filter Bar */}
      <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200/60 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 py-4 overflow-x-auto scrollbar-hide">
            {/* All Button */}
            <button
              onClick={() => setActiveCategory('all')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                activeCategory === 'all'
                  ? 'bg-primary-700 text-white shadow-md shadow-primary-200'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-300 hover:text-primary-700'
              }`}
            >
              {t('products.all')}
            </button>

            {/* Category Pills */}
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-primary-700 text-white shadow-md shadow-primary-200'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-300 hover:text-primary-700'
                }`}
              >
                {categoryIcons[cat]}
                {t(`products.categories.${cat}`)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="mb-4 text-sm text-gray-500">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No products found in this category.</p>
          </div>
        )}
      </section>
    </main>
  );
}
