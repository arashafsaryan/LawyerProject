import Image from 'next/image';
import styles from './ServiceImage.module.css';

const imagesByServiceSlug = {
  'civil-litigation': {
    src: '/images/services/courtroom-law.webp',
    alt: 'فضای دادگاه برای پیگیری دعاوی حقوقی',
  },
  'contract-law': {
    src: '/images/services/contract-law.webp',
    alt: 'اسناد و قراردادهای حقوقی',
  },
  'family-law': {
    src: '/images/services/service-family-law.webp',
    alt: 'امور خانواده',
  },
  'real-estate-law': {
    src: '/images/services/service-real-estate-law.webp',
    alt: 'امور ملکی',
  },
  'criminal-defense': {
    src: '/images/services/service-criminal-defense.webp',
    alt: 'وکالت کیفری',
  },
  'corporate-law': {
    src: '/images/services/service-corporate-law.webp',
    alt: 'حقوق شرکت‌ها و امور تجاری',
  },
  'administrative-law': {
    src: '/images/services/service-administrative-law.webp',
    alt: 'حقوق اداری و دولتی',
  },
  'inheritance-law': {
    src: '/images/services/service-inheritance-law.webp',
    alt: 'ارث و املاک',
  },
};

export function serviceImage(slug) {
  return imagesByServiceSlug[slug] || null;
}

export default function ServiceImage({ slug, variant = 'card' }) {
  const image = serviceImage(slug);
  if (!image) return null;
  const className = variant === 'detail' ? styles.detail : styles.card;

  return (
    <div className={className}>
      <Image src={image.src} alt={image.alt} fill sizes={variant === 'detail' ? '(max-width: 820px) 100vw, 820px' : '(max-width: 560px) 100vw, (max-width: 850px) 50vw, 33vw'} />
    </div>
  );
}
