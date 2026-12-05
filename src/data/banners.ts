import type { CategoryId } from './categories';

import heroEditorialImg from '../assets/images/hero_poshak_man_editorial_1796489699036.jpg';
import camelBlazerImg from '../assets/images/product_camel_blazer_1796489699671.jpg';
import ivoryBlouseImg from '../assets/images/product_ivory_silk_blouse_1796489699116.jpg';
import tailoredTrousersImg from '../assets/images/product_tailored_trousers_1796489699363.jpg';
import blackMidiDressImg from '../assets/images/product_black_midi_dress_1796489700818.jpg';
import leatherToteImg from '../assets/images/product_leather_tote_1796489700259.jpg';
import cashmereKnitSvg from '../assets/images/product_cashmere_knit.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-capsule',
    eyebrow: 'کالکشن منتخب پوشاک من',
    title: 'استایل مینیمال و کلاسیک زنانه',
    subtitle: 'ترکیب مانتوهای خوش‌دوخت، شومیزهای ابریشمی و شلوارهای پیله‌دار — سادگیِ ماندگار، استایلِ هر روز',
    ctaLabel: 'مشاهده کت بلیزر Atelier',
    targetProductId: 'poshak-camel-blazer',
    image: heroEditorialImg,
    gradientBg: 'from-[#efe6de] via-[#f5eee8] to-[#faf7f4]',
  },
  {
    id: 'slide-formal',
    eyebrow: 'استایل رسمی و نیمه‌رسمی',
    title: 'پیراهن میدی و شلوارهای Tailored',
    subtitle: 'برش‌های دقیق، پارچه‌های باکیفیت و رنگ‌های خنثی برای آراستگی بدون تکلف در طول روز',
    ctaLabel: 'مشاهده شومیز و پیراهن',
    targetCategory: 'shirts-dresses',
    image: blackMidiDressImg,
    gradientBg: 'from-[#ede3da] via-[#f4ede6] to-[#faf7f4]',
  },
  {
    id: 'slide-accessories',
    eyebrow: 'مکمل‌های چرمی و ابریشمی',
    title: 'کیف‌های کلاسیک Heritage',
    subtitle: 'طراحی هندسی ساده، یراق برنجی مات و هماهنگی کامل با پالت رنگ‌های خنثی پوشاک من',
    ctaLabel: 'مشاهده کیف چرمی',
    targetProductId: 'poshak-leather-tote',
    image: leatherToteImg,
    gradientBg: 'from-[#efe6de] via-[#f6f0ea] to-[#faf7f4]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-blazers',
    tag: 'استایل رسمی',
    title: 'مانتو و کت‌های کلاسیک',
    subtitle: 'برش راسته و پارچه تنفس‌پذیر',
    categoryId: 'coats-blazers',
    image: camelBlazerImg,
    surfaceGradient: 'from-[#f8f3ee] via-[#efe6de] to-[#e7dad0]',
  },
  {
    id: 'quad-blouses',
    tag: 'لطافت روزمره',
    title: 'شومیز و پیراهن ساده',
    subtitle: 'ابریشم‌ساتن و کرپ ایستاده',
    categoryId: 'shirts-dresses',
    image: ivoryBlouseImg,
    surfaceGradient: 'from-[#faf6f1] via-[#f2eae2] to-[#e9ddd2]',
  },
  {
    id: 'quad-trousers',
    tag: 'فرم کلاسیک',
    title: 'شلوار پیله‌دار و دامن',
    subtitle: 'کمر بلند و دوخت تمیز',
    categoryId: 'trousers-skirts',
    image: tailoredTrousersImg,
    surfaceGradient: 'from-[#f6f1ec] via-[#ede4db] to-[#e4d7cb]',
  },
  {
    id: 'quad-knitwear',
    tag: 'فصل خنک',
    title: 'بافت کشمیر و کاردیگان',
    subtitle: 'سبک و مناسب لایه‌پوشی',
    categoryId: 'knitwear',
    image: cashmereKnitSvg,
    surfaceGradient: 'from-[#f8f3ee] via-[#efe6de] to-[#e6d8cc]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'f-linen', name: 'Natural Linen', subtitle: 'الیاف کتان خنک و تنفس‌پذیر' },
  { id: 'f-silk', name: 'Matte Silk', subtitle: 'ابریشم مات با ریزش لطیف' },
  { id: 'f-merino', name: 'Merino Wool', subtitle: 'پشم مرینوس سبک و گرم' },
  { id: 'f-cashmere', name: 'Soft Cashmere', subtitle: 'بافت‌های ظریف چهارفصل' },
  { id: 'f-gabardine', name: 'Gabardine', subtitle: 'پارچه خوش‌ایست کت و ترنچ' },
  { id: 'f-crepe', name: 'Tailored Crepe', subtitle: 'کرپ سنگین بدون چروک' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 's-capsule', name: 'Capsule Wardrobe', subtitle: 'کمد مینیمال و کاربردی' },
  { id: 's-classic', name: 'Classic Fit', subtitle: 'برش‌های استاندارد و ماندگار' },
  { id: 's-neutral', name: 'Neutral Palette', subtitle: 'پالت رنگ‌های خنثی و اصیل' },
  { id: 's-smart', name: 'Smart Casual', subtitle: 'ترکیب راحت برای کار و شهر' },
  { id: 's-formal', name: 'Evening Formal', subtitle: 'شیک‌پوشی رسمی و بی‌تکلف' },
  { id: 's-timeless', name: 'Timeless Cut', subtitle: 'فراتر از ترندهای زودگذر' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-coats',
    title: 'مانتو، کت و ترنچ‌کت‌های کلاسیک',
    subtitle: 'طراحی ساده با دوخت ساختاریافته برای تمام موقعیت‌ها',
    categoryId: 'coats-blazers',
    image: camelBlazerImg,
  },
  {
    id: 'spot-dresses',
    title: 'شومیزهای ابریشمی و پیراهن‌های میدی',
    subtitle: 'انتخابی مطمئن برای استایل نیمه‌رسمی تا مهمانی‌های رسمی',
    categoryId: 'shirts-dresses',
    image: ivoryBlouseImg,
  },
];
