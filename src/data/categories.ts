export type CategoryId =
  | 'all'
  | 'coats-blazers'
  | 'shirts-dresses'
  | 'trousers-skirts'
  | 'knitwear'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک زنانه مینیمال و کلاسیک در کالکشن نمونه پوشاک من',
  },
  {
    id: 'coats-blazers',
    title: 'مانتو و کت کلاسیک',
    shortTitle: 'کت و مانتو',
    description: 'بلیزرهای خوش‌دوخت، ترنچ‌کت‌های کمربنددار و جلیقه‌های رسمی',
  },
  {
    id: 'shirts-dresses',
    title: 'شومیز و پیراهن',
    shortTitle: 'شومیز',
    description: 'شومیزهای ابریشمی ساده و پیراهن‌های میدی رسمی و نیمه‌رسمی',
  },
  {
    id: 'trousers-skirts',
    title: 'شلوار و دامن',
    shortTitle: 'شلوار',
    description: 'شلوارهای پارچه‌ای پیله‌دار کمر بلند و دامن‌های میدی کلاسیک',
  },
  {
    id: 'knitwear',
    title: 'بافت و پاییزه',
    shortTitle: 'بافت',
    description: 'پلیورهای ظریف کشمیر و کاردیگان‌های مینیمال برای فصل خنک',
  },
  {
    id: 'accessories',
    title: 'کیف، شال و اکسسوری',
    shortTitle: 'اکسسوری',
    description: 'کیف‌های چرمی ساختاریافته و شال‌های ابریشمی هماهنگ با استایل ساده',
  },
];
