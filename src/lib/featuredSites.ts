export interface FeaturedSite {
  demo?: boolean;
  preserveAddedEntry?: boolean;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  imageUrl: string;
  projectUrl: string;
}

export const FEATURED_SITES: FeaturedSite[] = [
  {
    titleAr: 'منصة مسار للتوظيف',
    titleEn: 'Masar Jobs Platform',
    descriptionAr: 'منصة توظيف سعودية: نشر وظائف، استيراد إعلانات، لوحة إدارة كاملة',
    descriptionEn: 'Saudi jobs platform: postings, ad import, full admin panel',
    imageUrl: '/works/masar-web-v2.jpg',
    projectUrl: 'https://masar-web-v2.vercel.app',
  },
  {
    demo: true,
    preserveAddedEntry: true,
    titleAr: 'شحنك',
    titleEn: 'Shahnak',
    descriptionAr: 'نموذج تصميم لمنصة شحن للتجار. الأسعار والبيانات أمثلة؛ الربط والدفع وإصدار البوالص غير مفعّلة.',
    descriptionEn: 'A shipping platform design demo for merchants. Sample prices and data; integrations, payments, and label issuance are disabled.',
    imageUrl: '/works/shipping-preview.jpg',
    projectUrl: 'https://shipping-platform-roan.vercel.app/',
  },
  {
    preserveAddedEntry: true,
    titleAr: 'قادة الاقتصاد',
    titleEn: 'Economic Leaders',
    descriptionAr: 'موقع برنامج إعلامي سعودي يعرض محاور الحلقات وفرص الرعاية.',
    descriptionEn: 'A Saudi media program website with episode topics and sponsorship information.',
    imageUrl: '/works/economy-preview.jpg',
    projectUrl: 'https://economy-ten-sigma.vercel.app/',
  },
  {
    titleAr: 'سوار وعي',
    titleEn: 'Sewar Waie',
    descriptionAr: 'موقع مركز تعافٍ: حجز استشارات وتعريف بالبرامج والباقات',
    descriptionEn: 'Recovery center site: consultation booking and programs',
    imageUrl: '/works/sewarwaie.jpg',
    projectUrl: 'https://sewarwaie.com',
  },
  {
    titleAr: 'معرض مكة للتموين 2027',
    titleEn: 'Makkah Catering Exhibition 2027',
    descriptionAr: 'موقع معرض: تسجيل زوار وحجز أجنحة وتعريف بالفعالية',
    descriptionEn: 'Exhibition site: visitor registration and booth booking',
    imageUrl: '/works/makkah-catering-exhibition-2027.jpg',
    projectUrl: 'https://makkah-catering-exhibition-2027.vercel.app',
  },
  {
    titleAr: 'آرت إنرجي',
    titleEn: 'Art Energy',
    descriptionAr: 'موقع وكالة دعاية وإعلان مع لوحة تحكم للمحتوى',
    descriptionEn: 'Ad agency site with a content admin dashboard',
    imageUrl: '/works/art-sigma-two.jpg',
    projectUrl: 'https://art-sigma-two.vercel.app',
  },
];

const normUrl = (u: string | null | undefined) =>
  (u || '').toLowerCase().replace(/^https?:\/\//, '').replace(/\/+$/, '');

/** Keep the existing featured order without replacing manually added entries for new projects. */
export function mergeWebsites<T extends { projectUrl?: string | null }>(apiWebsites: T[]): (T | FeaturedSite)[] {
  const featuredUrls = new Set(FEATURED_SITES.map((f) => normUrl(f.projectUrl)));
  const leading = FEATURED_SITES.flatMap<T | FeaturedSite>((f) => {
    const matches = f.preserveAddedEntry ? apiWebsites.filter((w) => normUrl(w.projectUrl) === normUrl(f.projectUrl)) : [];
    return matches.length ? matches.map((w) => ({...w, demo: f.demo ?? ('demo' in w ? w.demo : undefined)})) : [f];
  });
  return [...leading, ...apiWebsites.filter((w) => !featuredUrls.has(normUrl(w.projectUrl)))];
}
