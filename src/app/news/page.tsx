'use client';

import { useI18n } from '@/lib/i18n';
import { Calendar, Tag, ArrowRight } from 'lucide-react';

const newsArticles = [
  {
    id: 1,
    title: 'LumiCraft Launches New Smart LED Holiday String Lights Series',
    titleEs: 'LumiCraft lanza nueva serie de luces LED inteligentes para fiestas',
    excerpt: 'Our latest smart LED string lights feature app control, 16 million colors, and energy-efficient design perfect for commercial holiday displays.',
    excerptEs: 'Nuestras nuevas luces LED inteligentes cuentan con control por aplicación, 16 millones de colores y diseño eficiente para exhibiciones comerciales.',
    date: '2024-12-15',
    category: 'Product Launch',
  },
  {
    id: 2,
    title: 'Holiday Lighting Industry Trends: What to Expect in 2025',
    titleEs: 'Tendencias de la industria de iluminación festiva: Qué esperar en 2025',
    excerpt: 'From sustainable materials to IoT integration, explore the key trends shaping the commercial holiday lighting industry in the coming year.',
    excerptEs: 'Desde materiales sostenibles hasta integración IoT, explore las tendencias clave que dan forma a la industria de iluminación festiva comercial.',
    date: '2024-11-28',
    category: 'Industry News',
  },
  {
    id: 3,
    title: 'LumiCraft Expands Production Capacity with New Factory Wing',
    titleEs: 'LumiCraft amplía capacidad de producción con nueva ala de fábrica',
    excerpt: 'With growing global demand, our new 5,000 sqm facility expansion enables us to fulfill larger orders with faster turnaround times.',
    excerptEs: 'Con la creciente demanda global, nuestra nueva expansión de 5,000 m² nos permite cumplir pedidos más grandes con tiempos de entrega más rápidos.',
    date: '2024-10-20',
    category: 'Company News',
  },
  {
    id: 4,
    title: 'Energy Efficiency Standards: How Our Lights Meet Global Regulations',
    titleEs: 'Estándares de eficiencia energética: Cómo nuestras luces cumplen regulaciones globales',
    excerpt: 'Learn how LumiCraft holiday lights exceed international energy efficiency standards while delivering stunning illumination for commercial projects.',
    excerptEs: 'Descubra cómo las luces festivas LumiCraft superan los estándares internacionales de eficiencia energética mientras ofrecen iluminación impresionante.',
    date: '2024-09-10',
    category: 'Industry News',
  },
];

export default function NewsPage() {
  const { t, locale } = useI18n();

  return (
    <div className="min-h-screen bg-white">
      {/* Page Header */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t('news.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('news.subtitle')}
          </p>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {newsArticles.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Image Placeholder */}
                <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <div className="text-gray-400 text-sm font-medium">
                    News Image
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Category Badge & Date */}
                  <div className="flex items-center gap-4 mb-3">
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-full">
                      <Tag className="w-3 h-3" />
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm text-gray-500">
                      <Calendar className="w-3.5 h-3.5" />
                      {article.date}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                    {locale === 'es' ? article.titleEs : article.title}
                  </h2>

                  {/* Excerpt */}
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {locale === 'es' ? article.excerptEs : article.excerpt}
                  </p>

                  {/* Read More Link */}
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-primary-700 font-medium hover:text-primary-800 transition-colors"
                  >
                    {t('news.readMore')}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
