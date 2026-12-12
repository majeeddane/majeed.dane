// Real live sites built by Abdulmajeed. Used as fallback in the hero proof strip
// and the portfolio websites grid when the admin panel has no website items yet,
// so a fresh deploy never shows an empty works section. Once matching items are
// added from the admin panel, the API data wins and this list is ignored.
export interface FeaturedSite {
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

/** Featured real sites first, then any admin-panel websites whose URL is not already featured. */
export function mergeWebsites<T extends { projectUrl?: string | null }>(apiWebsites: T[]): T[] {
  const featuredUrls = new Set(FEATURED_SITES.map((f) => normUrl(f.projectUrl)));
  const rest = apiWebsites.filter((w) => !featuredUrls.has(normUrl(w.projectUrl)));
  return [...(FEATURED_SITES as unknown as T[]), ...rest];
}
