'use client';

import { useI18n } from '@/lib/i18n';
import { Factory, Award, Globe, Clock, Shield, Users, Truck, Zap } from 'lucide-react';

export default function AboutPage() {
  const { t } = useI18n();

  const stats = [
    { value: t('about.stat1Value'), label: t('about.stat1Label'), icon: Clock },
    { value: t('about.stat2Value'), label: t('about.stat2Label'), icon: Users },
    { value: t('about.stat3Value'), label: t('about.stat3Label'), icon: Factory },
    { value: t('about.stat4Value'), label: t('about.stat4Label'), icon: Truck },
  ];

  const whyChooseUs = [
    { icon: Award, title: t('about.why1Title'), text: t('about.why1Text') },
    { icon: Globe, title: t('about.why2Title'), text: t('about.why2Text') },
    { icon: Shield, title: t('about.why3Title'), text: t('about.why3Text') },
    { icon: Zap, title: t('about.why4Title'), text: t('about.why4Text') },
  ];

  const certifications = ['CE', 'UL', 'RoHS', 'FCC'];

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t('about.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('about.subtitle')}
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              {t('about.storyTitle')}
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              {t('about.story')}
            </p>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="text-center p-6 rounded-xl bg-gray-50 border border-gray-100"
                >
                  <Icon className="w-8 h-8 text-primary-700 mx-auto mb-4" />
                  <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            {t('about.whyTitle')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyChooseUs.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary-700" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {t('about.certifications')}
          </h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            {t('about.certsText')}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="p-6 bg-gray-50 rounded-xl border-2 border-gray-200 hover:border-primary-500 transition-colors"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary-700" />
                </div>
                <div className="text-lg font-bold text-gray-900">{cert}</div>
                <div className="text-sm text-gray-500 mt-1">Certified</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
