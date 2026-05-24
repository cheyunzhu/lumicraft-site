import { products } from '@/data/products';
import type { Metadata } from 'next';
import ProductDetail from '@/components/ProductDetail';

interface PageProps {
  params: { id: string };
}

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return {
      title: 'Product Not Found | LumiCraft',
      description: 'The requested product could not be found.',
    };
  }

  return {
    title: `${product.name} | LumiCraft Holiday Lighting`,
    description: product.description,
    openGraph: {
      title: `${product.name} | LumiCraft`,
      description: product.description,
      images: [
        {
          url: product.image,
          width: 800,
          height: 800,
          alt: product.name,
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: product.name,
      description: product.description,
      images: [product.image],
    },
  };
}

function ProductJsonLd({ product }: { product: (typeof products)[number] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.image,
    category: product.category,
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      priceValidUntil: '2025-12-31',
      seller: {
        '@type': 'Organization',
        name: 'LumiCraft International',
      },
    },
    brand: {
      '@type': 'Brand',
      name: 'LumiCraft',
    },
    manufacturer: {
      '@type': 'Organization',
      name: 'LumiCraft International',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Linhai',
        addressRegion: 'Zhejiang',
        addressCountry: 'CN',
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function ProductPage({ params }: PageProps) {
  const product = products.find((p) => p.id === params.id);

  return (
    <>
      {product && <ProductJsonLd product={product} />}
      <ProductDetail productId={params.id} />
    </>
  );
}
