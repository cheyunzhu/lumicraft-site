'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Package } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { t, locale } = useI18n();
  const name = locale === 'es' ? product.nameEs : product.name;
  const description = locale === 'es' ? product.descriptionEs : product.description;

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
        {/* Image */}
        <div className="relative aspect-square bg-gray-50 overflow-hidden">
          <Image
            src={product.image}
            alt={name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={product.featured}
            onError={(e) => {
              // Fallback if image not loaded
              (e.currentTarget as HTMLImageElement).style.display = 'none';
            }}
          />
          {/* Placeholder when no image */}
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 -z-10">
            <Package className="w-16 h-16 text-primary-300" />
          </div>
          {product.featured && (
            <div className="absolute top-3 left-3 bg-accent text-white text-xs font-medium px-2.5 py-1 rounded-full">
              {t('products.featured')}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="text-xs text-primary-600 font-medium mb-1 capitalize">
            {t(`products.categories.${product.category}`)}
          </div>
          <h3 className="font-semibold text-gray-900 text-sm leading-snug mb-2 line-clamp-2">
            {name}
          </h3>
          <p className="text-xs text-gray-500 line-clamp-2 mb-3 leading-relaxed">
            {description}
          </p>

          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-gray-400">From</div>
              <div className="text-base font-bold text-primary-900">
                ${product.price.toFixed(2)}
                <span className="text-xs font-normal text-gray-400 ml-1">/set</span>
              </div>
              <div className="text-xs text-gray-400">MOQ: {product.moq} sets</div>
            </div>
            <div className="flex items-center text-primary-700 text-sm font-medium group-hover:text-primary-900 transition-colors">
              {t('products.learnMore')}
              <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
