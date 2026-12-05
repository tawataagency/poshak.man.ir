import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'blazer'
  | 'blouse'
  | 'trousers'
  | 'dress'
  | 'trench'
  | 'knit'
  | 'bag'
  | 'scarf';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-blazer',
    title: 'کت بلیزر',
    icon: 'blazer',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'کت بلیزر Atelier با ترکیب کتان و پشم',
        caption: 'الگوی کلاسیک، رنگ شتری طبیعی و دوخت آراسته برای استایل اداری و روزمره.',
        accentLabel: 'کالکشن کت',
        targetProductId: 'poshak-camel-blazer',
        gradientClass: 'from-[#faf7f4] via-[#efe6de] to-[#e6d9cd]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ و سایز متناسب',
        caption: 'در صفحه محصول می‌توانید موجودی هر سایز و رنگ را بررسی و با اطمینان انتخاب کنید.',
        accentLabel: 'راهنمای تنوع',
        targetProductId: 'poshak-camel-blazer',
        gradientClass: 'from-[#f8f3ee] via-[#efe6de] to-[#e3d5c8]',
      },
    ],
  },
  {
    id: 'story-blouse',
    title: 'شومیز ابریشم',
    icon: 'blouse',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'لطافت ابریشم‌ساتن در برش مینیمال',
        caption: 'شومیز عاجی پوشاک من به‌سادگی با شلوار پیله‌دار یا دامن میدی ست می‌شود.',
        accentLabel: 'پایه استایل',
        targetProductId: 'poshak-ivory-blouse',
        gradientClass: 'from-[#faf7f4] via-[#f3ece6] to-[#e8ddd3]',
      },
    ],
  },
  {
    id: 'story-trousers',
    title: 'شلوار پیله‌دار',
    icon: 'trousers',
    slides: [
      {
        id: 'st-3-1',
        headline: 'شلوار کمر بلند Wide Tailored',
        caption: 'فرم کشیده، پارچه ضدچروک و پیله‌های کلاسیک برای استفاده طولانی‌مدت.',
        accentLabel: 'کلاسیک روزمره',
        targetProductId: 'poshak-pleated-trousers',
        gradientClass: 'from-[#f9f5f1] via-[#efe6de] to-[#e5d8cc]',
      },
    ],
  },
  {
    id: 'story-dress',
    title: 'پیراهن میدی',
    icon: 'dress',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'پیراهن رسمی Minimal Noir',
        caption: 'برش A-Line، یقه قایقی ساده و پارچه کرپ سنگین برای استایل‌های رسمی و عصرانه.',
        accentLabel: 'استایل رسمی',
        targetProductId: 'poshak-black-midi-dress',
        gradientClass: 'from-[#faf7f4] via-[#f0e7df] to-[#e5d9ce]',
      },
    ],
  },
  {
    id: 'story-trench',
    title: 'ترنچ‌کت',
    icon: 'trench',
    slides: [
      {
        id: 'st-5-1',
        headline: 'ترنچ‌کت کمربنددار London Sand',
        caption: 'طراحی ماندگار با کمربند هم‌رنگ و پارچه گاباردین برای فصل‌های معتدل.',
        accentLabel: 'مانتو کلاسیک',
        targetProductId: 'poshak-trench-coat',
        gradientClass: 'from-[#faf7f4] via-[#efe6de] to-[#e4d6c9]',
      },
    ],
  },
  {
    id: 'story-knit',
    title: 'بافت کشمیر',
    icon: 'knit',
    slides: [
      {
        id: 'st-6-1',
        headline: 'پلیور یقه اسکی ظریف و سبک',
        caption: 'مناسب لایه‌پوشی زیر کت بلیزر در روزهای خنک بدون ایجاد حجم اضافه.',
        accentLabel: 'کالکشن پاییزه',
        targetProductId: 'poshak-cashmere-knit',
        gradientClass: 'from-[#f9f5f0] via-[#efe6de] to-[#e6dad0]',
      },
    ],
  },
  {
    id: 'story-bag',
    title: 'کیف چرمی',
    icon: 'bag',
    slides: [
      {
        id: 'st-7-1',
        headline: 'کیف ساختاریافته Heritage',
        caption: 'طراحی هندسی ساده با قفل برنجی مات در رنگ‌های اسپرسو و مشکی.',
        accentLabel: 'اکسسوری چرم',
        targetProductId: 'poshak-leather-tote',
        gradientClass: 'from-[#faf7f4] via-[#efe6de] to-[#e4d5c7]',
      },
    ],
  },
  {
    id: 'story-scarf',
    title: 'شال ابریشمی',
    icon: 'scarf',
    slides: [
      {
        id: 'st-8-1',
        headline: 'شال ابریشمی حاشیه‌دار عاجی',
        caption: 'تکمیل‌کننده ساده و شیک برای مانتوها و کت‌های تک‌رنگ.',
        accentLabel: 'جزئیات استایل',
        targetProductId: 'poshak-silk-scarf',
        gradientClass: 'from-[#faf7f4] via-[#f2eae2] to-[#e7dbd0]',
      },
    ],
  },
];
