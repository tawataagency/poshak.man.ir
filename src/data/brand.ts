export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'poshak-man',
  persianName: 'پوشاک من',
  latinName: 'POSHAK MAN',
  domainTitle: 'پوشاک زنانه مینیمال و کلاسیک',
  slogan: 'سادگیِ ماندگار، استایلِ هر روز',
  description:
    'فروشگاه اینترنتی پوشاک من با تمرکز بر پوشاک زنانه مینیمال و کلاسیک؛ مجموعه‌ای منتخب از لباس‌های شیک، ساده و باکیفیت برای استایل‌های روزمره، نیمه‌رسمی و رسمی، فارغ از ترندهای زودگذر.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، سایزبندی و موجودی به‌عنوان داده نمونه ارائه شده‌اند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/730420867_17945782206226506_1853316088483923537_n_53cba2af.jpg`,
  palette: {
    primary: '#7d5a40',
    primaryHover: '#654732',
    primarySoft: 'rgba(125, 90, 64, 0.1)',
    secondary: '#3f624d',
    background: '#faf7f4',
    surface: '#ffffff',
    surfaceAlt: '#f3ece6',
    text: '#1c1917',
    muted: '#6b625b',
    border: '#e7ddd4',
    dark: '#1f1c1a',
    darkElevated: '#2c2724',
  },
  searchKeywords: [
    'کت بلیزر',
    'شومیز ابریشمی',
    'شلوار پیله‌دار',
    'پیراهن میدی',
    'ترنچ‌کت کلاسیک',
    'کیف چرمی',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
