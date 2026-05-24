'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Star, Globe, Factory, Truck, Package, Shield, Users } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { featuredProducts } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function HomePage() {
  const { t } = useI18n();

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-800 to-primary-900 text-white overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              {t('hero.title')}{' '}
              <span className="text-accent">{t('hero.titleHighlight')}</span>
            </h1>
            <p className="text-lg sm:text-xl text-primary-100 mb-10 leading-relaxed max-w-2xl">
              {t('hero.subtitle')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <Link
                href="/products"
                className="inline-flex items-center justify-center px-8 py-4 bg-accent hover:bg-accent/90 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                {t('hero.cta')}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 transition-all duration-300"
              >
                {t('hero.ctaSecondary')}
              </Link>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 max-w-lg">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10">
                <div className="text-2xl sm:text-3xl font-bold">{t('hero.stat1Value')}</div>
                <div className="text-xs sm:text-sm text-primary-200 mt-1">{t('hero.stat1Label')}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10">
                <div className="text-2xl sm:text-3xl font-bold">{t('hero.stat2Value')}</div>
                <div className="text-xs sm:text-sm text-primary-200 mt-1">{t('hero.stat2Label')}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10">
                <div className="text-2xl sm:text-3xl font-bold">{t('hero.stat3Value')}</div>
                <div className="text-xs sm:text-sm text-primary-200 mt-1">{t('hero.stat3Label')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {t('products.title')}
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              {t('products.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-flex items-center px-6 py-3 text-primary-700 hover:text-primary-900 font-semibold border-2 border-primary-200 hover:border-primary-400 rounded-xl transition-all duration-300 hover:-translate-y-0.5"
            >
              View All Products
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-gray-50 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {t('about.whyUs')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Factory Direct */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
              <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mb-6">
                <Factory className="w-7 h-7 text-primary-700" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {t('about.why1Title')}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {t('about.why1Text')}
              </p>
            </div>

            {/* OEM & ODM */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
              <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mb-6">
                <Package className="w-7 h-7 text-primary-700" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {t('about.why2Title')}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {t('about.why2Text')}
              </p>
            </div>

            {/* Fast Sampling */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
              <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mb-6">
                <Truck className="w-7 h-7 text-primary-700" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {t('about.why3Title')}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {t('about.why3Text')}
              </p>
            </div>

            {/* Global Shipping */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
              <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mb-6">
                <Globe className="w-7 h-7 text-primary-700" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {t('about.why4Title')}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {t('about.why4Text')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-900 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <Star className="w-10 h-10 text-accent mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Start Your Next Order?
            </h2>
            <p className="text-primary-200 text-lg mb-10 leading-relaxed">
              Get competitive pricing, fast samples, and reliable delivery. Our team is ready to help you bring your lighting vision to life.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent hover:bg-accent/90 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              {t('hero.ctaSecondary')}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
