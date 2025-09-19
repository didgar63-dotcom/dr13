import Head from 'next/head';
import React from 'react';

type SEOProps = {
  title?: string;
  description?: string;
  slug?: string;
};

export default function SEO({ title, description, slug }: SEOProps) {
  const base = 'https://dr-didgar.ir';
  const url = slug ? `${base}${slug}` : base;
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'مؤسسه دکتر دیدگر',
    url: base,
    logo: `${base}/logo.svg`,
    contactPoint: [{ '@type': 'ContactPoint', telephone: '+98-912-406-7596', contactType: 'customer service', areaServed: 'IR' }]
  };
  return (
    <Head>
      <title>{title ?? 'مؤسسه دکتر دیدگر'}</title>
      <meta name="description" content={description ?? 'پشتیبانی کامل پروژه‌های دانشگاهی و علمی: پروپوزال، تحلیل داده، نگارش و ویرایش علمی.'} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta property="og:title" content={title ?? 'مؤسسه دکتر دیدگر'} />
      <meta property="og:description" content={description ?? 'پشتیبانی کامل پروژه‌های دانشگاهی و علمی'} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
    </Head>
  );
}
