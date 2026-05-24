'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Send, Package, Shield, CheckCircle } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';

interface ProductDetailProps {
  productId: string;
}

export default function ProductDetail({ productId }: ProductDetailProps) {
  const { t, locale } = useI18n();
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center px-4">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h1>
          <p className="text-gray-500 mb-6">
            The product you are looking for does not exist or has been removed.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-primary-700 font-medium hover:text-primary-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Products
          </Link>
        </div>
      </main>
    );
  }

  const name = locale === 'es' ? product.nameEs : product.name;
  const description = locale === 'es' ? product.descriptionEs : product.description;
  const features = locale === 'es' ? product.featuresEs : product.features;

  // Related products: same category, exclude current, max 3
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Breadcrumb / Back link */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('products.title')}
          </Link>
        </div>
      </div>

      {/* Product Detail Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          <div className="relative aspect-square bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
            <Image
              src={product.image}
              alt={name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
            {/* Fallback */}
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 -z-10">
              <Package className="w-24 h-24 text-primary-200" />
            </div>
            {product.featured && (
              <div className="absolute top-4 left-4 bg-accent text-white text-xs font-medium px-3 py-1.5 rounded-full">
                {t('products.featured')}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col">
            {/* Category Badge */}
            <div className="inline-flex items-center gap-1.5 w-fit px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-medium mb-4">
              {t(`products.categories.${product.category}`)}
            </div>

            {/* Name */}
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              {name}
            </h1>

            {/* Price & MOQ */}
            <div className="flex items-baseline gap-4 mb-6 pb-6 border-b border-gray-100">
              <div>
                <span className="text-3xl font-bold text-primary-900">
                  ${product.price.toFixed(2)}
                </span>
                <span className="text-sm text-gray-400 ml-1">/set</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-gray-500">
                <Package className="w-4 h-4" />
                MOQ: {product.moq} sets
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed mb-6">
              {description}
            </p>

            {/* Features */}
            <div className="mb-6">
              <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">
                {t('products.features')}
              </h2>
              <ul className="space-y-2.5">
                {features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specs Table */}
            <div className="mb-8">
              <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">
                {t('products.specs')}
              </h2>
              <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                <table className="w-full text-sm">
                  <tbody>
                    {Object.entries(product.specs).map(([key, value], idx) => (
                      <tr
                        key={key}
                        className={idx % 2 === 0 ? 'bg-gray-50/50' : 'bg-white'}
                      >
                        <td className="px-4 py-2.5 font-medium text-gray-700 w-2/5">
                          {key}
                        </td>
                        <td className="px-4 py-2.5 text-gray-600">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Trust Signals */}
            <div className="flex items-center gap-4 mb-6 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <Shield className="w-3.5 h-3.5 text-green-500" />
                UL/CE/RoHS
              </div>
              <div className="flex items-center gap-1">
                <Package className="w-3.5 h-3.5 text-blue-500" />
                OEM/ODM Available
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-auto">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-700 text-white font-medium rounded-xl hover:bg-primary-800 transition-colors shadow-md shadow-primary-200"
              >
                <Send className="w-4 h-4" />
                {t('products.inquire')}
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-700 font-medium rounded-xl border border-gray-200 hover:border-primary-300 hover:text-primary-700 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                {t('products.title')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
          <div className="border-t border-gray-200 pt-10">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
              {t('products.relatedProducts')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((relProduct) => (
                <ProductCard key={relProduct.id} product={relProduct} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
