'use client';

import { useLanguage } from '@/lib/language-context';
import { useState, useEffect, useMemo } from 'react';
import { useToast } from '@/hooks/use-toast';
import { cachedFetch } from '@/lib/content-cache';
import type { ContentItem } from '@/app/page';
import { ArrowUpRight, Download, FileText, MessageCircle, MapPin, Code2, Palette } from 'lucide-react';

interface HeroSectionProps {
  initialContent?: ContentItem[];
}

interface WebItem {
  demo?: boolean;
  titleAr: string;
  titleEn: string;
  imageUrl: string;
  projectUrl: string | null;
  category: string;
  visible: boolean;
}

import { FEATURED_SITES, mergeWebsites } from '@/lib/featuredSites';

const WHATSAPP_NUMBER = '966554767928';

export default function HeroSection({ initialContent = [] }: HeroSectionProps) {
  const { isRTL, t } = useLanguage();
  const { toast } = useToast();

  const initialMap = useMemo(() => {
    const map: Record<string, { valueAr: string; valueEn: string }> = {};
    initialContent.forEach((item) => {
      map[item.key] = { valueAr: item.valueAr || '', valueEn: item.valueEn || '' };
    });
    return map;
  }, [initialContent]);

  const [content, setContent] = useState(initialMap);
  const [webItems, setWebItems] = useState<(WebItem | (typeof FEATURED_SITES)[number])[]>([]);

  useEffect(() => {
    if (initialContent.length > 0) return;
    cachedFetch<{ key: string; valueAr: string; valueEn: string }[]>('/api/content')
      .then((data) => {
        const map: Record<string, { valueAr: string; valueEn: string }> = {};
        data.forEach((i) => {
          map[i.key] = { valueAr: i.valueAr || '', valueEn: i.valueEn || '' };
        });
        setContent(map);
      })
      .catch(() => {});
  }, [initialContent.length]);

  useEffect(() => {
    cachedFetch<WebItem[]>('/api/portfolio')
      .then((d) =>
        setWebItems(
          mergeWebsites(
            (Array.isArray(d) ? d : []).filter(
              (i) => i.visible && i.category === 'websites' && i.imageUrl && !i.imageUrl.startsWith('/placeholder')
            )
          )
        )
      )
      .catch(() => {});
  }, []);

  const profileImageUrl = content['profile_image']?.valueAr || null;
  const cvUrl = content['cv_file']?.valueAr || null;
  const portfolioFile = content['portfolio_file'];
  const portfolioFileUrl = isRTL
    ? portfolioFile?.valueAr || portfolioFile?.valueEn
    : portfolioFile?.valueEn || portfolioFile?.valueAr;
  const designPdfUrl = portfolioFileUrl?.trim().startsWith('https://') ? portfolioFileUrl.trim() : null;
  const stat = (k: string, fallback: string) => content[k]?.valueAr || fallback;

  const handleCv = () => {
    if (!cvUrl) {
      toast({
        title: t('لم يتم رفع الملف بعد', 'File not uploaded yet'),
        description: t('سيتم إضافة الملف قريباً', 'The file will be added soon'),
      });
      return;
    }
    window.open(cvUrl, '_blank');
  };

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    t('مرحباً عبدالمجيد، اطلعت على موقعك وأود التواصل معك.', 'Hi Abdulmajeed, I saw your portfolio and would like to get in touch.')
  )}`;

  const featured = webItems.slice(0, 2);
  const webCount = webItems.length;

  const stats = [
    { n: String(FEATURED_SITES.length), l: t('مواقع مختارة', 'Featured websites') },
    { n: '2023', l: t('دبلوم علوم حاسوب', 'CS diploma') },
  ];

  return (
    <section id="hero" dir={isRTL ? 'rtl' : 'ltr'} className="hero2">
      <div className="hero2-bg" aria-hidden />
      <div className="hero2-grid" aria-hidden />

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 hero2-inner">
        {/* ── Text column ── */}
        <div className="hero2-text">
          <div className="hero2-badge hero-in" style={{ animationDelay: '0.05s' }}>
            <span className="dot" />
            {t('مصمم جرافيك ومطور ويب · الرياض', 'Graphic designer & web developer · Riyadh')}
          </div>

          <p className="hero2-hello hero-in" style={{ animationDelay: '0.12s' }}>
            {t('أهلاً، أنا', "Hi, I'm")}
          </p>
          <h1 className="hero2-name hero-in" style={{ animationDelay: '0.18s' }}>
            {t('عبدالمجيد ضاعني', 'Abdulmajeed Dhanei')}
          </h1>

          <div className="hero2-roles hero-in" style={{ animationDelay: '0.26s' }}>
            <span className="role role-design">
              <Palette className="h-[1em] w-[1em]" />
              {t('مصمم جرافيك', 'Graphic Designer')}
            </span>
            <span className="amp">+</span>
            <span className="role role-code">
              <Code2 className="h-[1em] w-[1em]" />
              {t('مطور ويب', 'Web Developer')}
            </span>
          </div>

          <p className="hero2-lead hero-in" style={{ animationDelay: '0.34s' }}>
            {t(
              'أصمم الهوية البصرية وأبني مواقع سريعة من الفكرة للنشر. تصميم يلفت النظر، وموقع يشتغل صح.',
              'I design brand identities and build fast websites from idea to launch. Design that gets noticed, sites that work.'
            )}
          </p>

          <div className="hero2-cta hero-in" style={{ animationDelay: '0.42s' }}>
            <button onClick={() => go('portfolio')} className="btn-primary2">
              {t('شاهد أعمالي', 'View my work')}
              <ArrowUpRight className="h-4 w-4" />
            </button>
            {designPdfUrl && (
              <a href={designPdfUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost2 design-pdf-link">
                <FileText aria-hidden="true" className="h-4 w-4" />
                {t('ملف أعمال التصميم', 'Design Portfolio')}
                <span className="design-pdf-format" dir="ltr">PDF</span>
              </a>
            )}
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost2">
              <MessageCircle className="h-4 w-4" />
              {t('تواصل واتساب', 'WhatsApp me')}
            </a>
            <button onClick={handleCv} className="btn-ghost2">
              <Download className="h-4 w-4" />
              {t('السيرة الذاتية', 'Download CV')}
            </button>
          </div>

          <div className="hero2-loc hero-in" style={{ animationDelay: '0.5s' }}>
            <MapPin className="h-3.5 w-3.5" />
            {t('الرياض، المملكة العربية السعودية', 'Riyadh, Saudi Arabia')}
          </div>
        </div>

        {/* ── Visual column ── */}
        <div className="hero2-visual hero-in" style={{ animationDelay: '0.3s' }}>
          <div className="hero2-photo-wrap">
            <div className="hero2-photo-ring" aria-hidden />
            {(profileImageUrl || '/portrait.jpg') ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profileImageUrl || '/portrait.jpg'} alt={t('عبدالمجيد ضاعني', 'Abdulmajeed Dhanei')} className="hero2-photo" fetchPriority="high" />
            ) : (
              <div className="hero2-photo flex items-center justify-center text-6xl font-bold text-white/20">A</div>
            )}



            {/* design card */}
            <div className="float-card float-design" aria-hidden>
              <div className="sw-row"><i style={{ background: '#C9A84C' }} /><i style={{ background: '#0A1628' }} /><i style={{ background: '#2DD4BF' }} /><i style={{ background: '#F0F4F8' }} /></div>
              <span>Aa  Brand Identity</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Live web projects strip (real screenshots from his own portfolio) ── */}
      {featured.length > 0 && (
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 hero2-proof hero-in" style={{ animationDelay: '0.6s' }}>
          <div className="proof-label">
            <span className="dot-cyan" />
            {t('مشاريع ويب مختارة', 'Selected web projects')}
          </div>
          <div className="proof-grid">
            {featured.map((w, i) => (
              <a key={i} href={w.projectUrl || '#portfolio'} target={w.projectUrl ? '_blank' : undefined} rel="noopener noreferrer" className="proof-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.imageUrl} alt="" loading="lazy" />
                <div className="proof-caption">
                  <span>{t(w.titleAr, w.titleEn)}</span>
                  {w.demo && <small className="bw-tag bw-tag-demo">{t('نموذج تجريبي', 'Design demo')}</small>}
                  <ArrowUpRight aria-hidden="true" className="proof-arrow h-4 w-4" />
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* ── Stats ── */}
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="hero2-stats hero-in" style={{ animationDelay: '0.7s' }}>
          {stats.map((s) => (
            <div key={s.l}>
              <b dir="ltr" style={{ alignSelf: 'flex-start' }}>{s.n}</b>
              <span>{s.l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
