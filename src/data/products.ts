import type { CategoryId } from './categories';

import camelBlazerImg from '../assets/images/product_camel_blazer_1796489699671.jpg';
import ivoryBlouseImg from '../assets/images/product_ivory_silk_blouse_1796489699116.jpg';
import tailoredTrousersImg from '../assets/images/product_tailored_trousers_1796489699363.jpg';
import blackMidiDressImg from '../assets/images/product_black_midi_dress_1796489700818.jpg';
import leatherToteImg from '../assets/images/product_leather_tote_1796489700259.jpg';
import trenchCoatSvg from '../assets/images/product_trench_coat.svg';
import tailoredVestSvg from '../assets/images/product_tailored_vest.svg';
import pleatedSkirtSvg from '../assets/images/product_pleated_skirt.svg';
import cashmereKnitSvg from '../assets/images/product_cashmere_knit.svg';
import cardiganKnitSvg from '../assets/images/product_cardigan_knit.svg';
import silkScarfSvg from '../assets/images/product_silk_scarf.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'poshak-camel-blazer',
    title: 'کت بلیزر کلاسیک کتان و پشم پوشاک من مدل Atelier',
    englishModel: 'POSHAK MAN Atelier Linen Blazer',
    brandName: 'POSHAK MAN',
    categoryId: 'coats-blazers',
    categoryLabel: 'مانتو و کت کلاسیک',
    image: camelBlazerImg,
    gallery: [camelBlazerImg, tailoredVestSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'کت بلیزر تک‌دکمه با برش کلاسیک، سرشانه ساختاریافته و پارچه ترکیب کتان و پشم تنفس‌پذیر.',
    fullDescription:
      'کت بلیزر مدل Atelier برای تکمیل کمد کپسولی و استایل‌های رسمی تا نیمه‌رسمی طراحی شده است. الگوی خوش‌فرم، یقه انگلیسی ظریف و دوخت تمیز داخلی باعث می‌شود به‌راحتی روی شومیز ابریشمی یا پلیور نازک بنشیند. این مشخصات و قیمت‌ها به‌عنوان نمونه نمایشی در پیش‌نمایش فروشگاه ثبت شده‌اند.',
    variants: [
      {
        id: 'blazer-camel-s',
        label: 'شتری روشن · سایز S (۳۶-۳۸)',
        colorName: 'شتری روشن',
        colorHex: '#C2A382',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S (۳۶-۳۸)',
        price: 4850000,
        originalPrice: 5400000,
        stock: 7,
        image: camelBlazerImg,
      },
      {
        id: 'blazer-camel-m',
        label: 'شتری روشن · سایز M (۳۸-۴۰)',
        colorName: 'شتری روشن',
        colorHex: '#C2A382',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M (۳۸-۴۰)',
        price: 4850000,
        originalPrice: 5400000,
        stock: 5,
        image: camelBlazerImg,
      },
      {
        id: 'blazer-espresso-m',
        label: 'قهوه‌ای اسپرسو · سایز M (۳۸-۴۰)',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#4A382B',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M (۳۸-۴۰)',
        price: 4950000,
        stock: 3,
        image: camelBlazerImg,
      },
      {
        id: 'blazer-espresso-l',
        label: 'قهوه‌ای اسپرسو · سایز L (۴۰-۴۲)',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#4A382B',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L (۴۰-۴۲)',
        price: 4950000,
        stock: 0,
        image: camelBlazerImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ترکیب ۵۵٪ کتان طبیعی و ۴۵٪ پشم لطیف' },
      { label: 'فرم و برش', value: 'راسته نیمه‌آزاد با یقه انگلیسی کلاسیک' },
      { label: 'آستر داخلی', value: 'آستر ویسکوز سبک و ضدالکتریسیته ساکن' },
      { label: 'مناسب برای', value: 'استایل رسمی، اداری و ترکیب نیمه‌رسمی روزمره' },
      { label: 'نحوه نگهداری', value: 'خشکشویی ملایم و بخاردهی با دمای پایین' },
    ],
    faqs: [
      {
        question: 'تن‌خور کت بلیزر Atelier چگونه است؟',
        answer: 'در این مدل نمونه، فرم کت راسته و متعادل طراحی شده تا روی شومیز یا بافت نازک بدون کشیدگی در سرشانه قرار بگیرد.',
      },
      {
        question: 'آیا رنگ شتری در تصویر با رنگ واقعی هماهنگ است؟',
        answer: 'تصاویر پیش‌نمایش با نور طبیعی استودیو ثبت شده‌اند و رنگ طبیعی پارچه بدون فیلتر اغراق‌شده نمایش داده می‌شود.',
      },
    ],
  },
  {
    id: 'poshak-ivory-blouse',
    title: 'شومیز ابریشمی ساده پوشاک من مدل Silk Classic',
    englishModel: 'POSHAK MAN Silk Classic Shirt',
    brandName: 'POSHAK MAN',
    categoryId: 'shirts-dresses',
    categoryLabel: 'شومیز و پیراهن',
    image: ivoryBlouseImg,
    gallery: [ivoryBlouseImg, silkScarfSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'شومیز دکمه‌دار با پارچه ابریشم‌ساتن مات، یقه باز کلاسیک و دکمه‌های صدفی مینیمال.',
    fullDescription:
      'شومیز Silk Classic یکی از پایه‌های اصلی استایل مینیمال زنانه است که به‌تنهایی یا زیر کت بلیزر جلوه‌ای آراسته و بی‌تکلف می‌سازد. لطافت بافت پارچه و دوخت مخفی در سرآستین، راحتی استفاده طولانی در طول روز را فراهم می‌کند.',
    variants: [
      {
        id: 'blouse-ivory-s',
        label: 'عاجی شیری · سایز S (۳۶-۳۸)',
        colorName: 'عاجی شیری',
        colorHex: '#EFE8DC',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S (۳۶-۳۸)',
        price: 2680000,
        originalPrice: 3100000,
        stock: 11,
        image: ivoryBlouseImg,
      },
      {
        id: 'blouse-ivory-m',
        label: 'عاجی شیری · سایز M (۳۸-۴۰)',
        colorName: 'عاجی شیری',
        colorHex: '#EFE8DC',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M (۳۸-۴۰)',
        price: 2680000,
        originalPrice: 3100000,
        stock: 9,
        image: ivoryBlouseImg,
      },
      {
        id: 'blouse-sand-l',
        label: 'بژ شنی · سایز L (۴۰-۴۲)',
        colorName: 'بژ شنی',
        colorHex: '#D8C7B4',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L (۴۰-۴۲)',
        price: 2780000,
        stock: 4,
        image: ivoryBlouseImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ابریشم‌ساتن مات لطیف با ریزش نرم' },
      { label: 'فرم یقه و آستین', value: 'یقه باز کلاسیک با سرآستین دکمه‌دار' },
      { label: 'تن‌خور', value: 'آزاد و متعادل مناسب استایل روزمره و اداری' },
      { label: 'شستشو', value: 'شستشوی دستی با آب سرد و شوینده ملایم' },
    ],
    faqs: [
      {
        question: 'آیا پارچه شومیز بدن‌نماست؟',
        answer: 'پارچه ابریشم‌ساتن این مدل نمونه تراکم استاندارد دارد؛ در رنگ عاجی استفاده از زیرپوش هم‌رنگ پوست توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'poshak-pleated-trousers',
    title: 'شلوار پارچه‌ای کمر بلند پیله‌دار پوشاک من مدل Wide Tailored',
    englishModel: 'POSHAK MAN Wide Tailored Trousers',
    brandName: 'POSHAK MAN',
    categoryId: 'trousers-skirts',
    categoryLabel: 'شلوار و دامن',
    image: tailoredTrousersImg,
    gallery: [tailoredTrousersImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'شلوار کمر بلند با پیله‌های ظریف جلو، خط اتوی تمیز و دمپای گشاد و متعادل.',
    fullDescription:
      'شلوار Wide Tailored با قد استاندارد و فاق بلند، فرم کشیده و کلاسیک به استایل می‌بخشد. جیب‌های جانبی مخفی و کمربند پارچه‌ای یکدست، ترکیب این مدل را با کت بلیزر یا شومیز ساده بسیار هماهنگ می‌کند.',
    variants: [
      {
        id: 'trousers-taupe-36',
        label: 'طوسی موکا · سایز ۳۶',
        colorName: 'طوسی موکا',
        colorHex: '#7A6F66',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶ (S)',
        price: 3150000,
        originalPrice: 3600000,
        stock: 8,
        image: tailoredTrousersImg,
      },
      {
        id: 'trousers-taupe-38',
        label: 'طوسی موکا · سایز ۳۸',
        colorName: 'طوسی موکا',
        colorHex: '#7A6F66',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 3150000,
        originalPrice: 3600000,
        stock: 6,
        image: tailoredTrousersImg,
      },
      {
        id: 'trousers-charcoal-40',
        label: 'ذغالی کلاسیک · سایز ۴۰',
        colorName: 'ذغالی کلاسیک',
        colorHex: '#2F2D2B',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 3250000,
        stock: 5,
        image: tailoredTrousersImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'گاباردین پشم-ویسکوز ضدچروک' },
      { label: 'فرم کمر', value: 'کمر بلند با پل کمربند و قزن مخفی' },
      { label: 'طراحی پاچه', value: 'دمپاگشاد راسته با پیله دوگانه جلو' },
      { label: 'فصل مناسب', value: 'چهارفصل و استایل رسمی روزانه' },
    ],
    faqs: [
      {
        question: 'آیا نیاز به کوتاه‌کردن قد شلوار هست؟',
        answer: 'قد شلوار استاندارد طراحی شده تا هم با کفش لوفر تخت و هم با پاشنه متوسط به‌خوبی بنشیند.',
      },
    ],
  },
  {
    id: 'poshak-black-midi-dress',
    title: 'پیراهن میدی رسمی کرپ پوشاک من مدل Minimal Noir',
    englishModel: 'POSHAK MAN Minimal Noir Dress',
    brandName: 'POSHAK MAN',
    categoryId: 'shirts-dresses',
    categoryLabel: 'شومیز و پیراهن',
    image: blackMidiDressImg,
    gallery: [blackMidiDressImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'پیراهن میدی مشکی با برش A-Line، کمر خوش‌فرم و یقه قایقی ساده برای مهمانی و قرارهای رسمی.',
    fullDescription:
      'پیراهن Minimal Noir نماد سادگی جاودانه در پوشاک زنانه است. پارچه کرپ سنگین با ایستایی تمیز، برش متناسب بالاتنه و دامن کلوش ملایم، انتخابی مطمئن برای استایل‌های رسمی و نیمه‌رسمی بدون وابستگی به ترندهای زودگذر می‌سازد.',
    variants: [
      {
        id: 'dress-black-s',
        label: 'مشکی کلاسیک · سایز S (۳۶-۳۸)',
        colorName: 'مشکی کلاسیک',
        colorHex: '#1C1917',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S (۳۶-۳۸)',
        price: 4200000,
        originalPrice: 4750000,
        stock: 6,
        image: blackMidiDressImg,
      },
      {
        id: 'dress-black-m',
        label: 'مشکی کلاسیک · سایز M (۳۸-۴۰)',
        colorName: 'مشکی کلاسیک',
        colorHex: '#1C1917',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M (۳۸-۴۰)',
        price: 4200000,
        originalPrice: 4750000,
        stock: 4,
        image: blackMidiDressImg,
      },
      {
        id: 'dress-espresso-l',
        label: 'قهوه‌ای تیره · سایز L (۴۰-۴۲)',
        colorName: 'قهوه‌ای تیره',
        colorHex: '#3B2C24',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L (۴۰-۴۲)',
        price: 4350000,
        stock: 2,
        image: blackMidiDressImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ مات با ایستایی ساختاریافته و آستر سبک' },
      { label: 'قد پیراهن', value: 'میدی (پایین‌تر از زانو)' },
      { label: 'بستن لباس', value: 'زیپ مخفی در پشت لباس' },
      { label: 'مناسبت', value: 'مهمانی‌های رسمی، گالری و قرارهای عصرانه' },
    ],
    faqs: [
      {
        question: 'آیا می‌توان این پیراهن را با کت بلیزر ست کرد؟',
        answer: 'بله، یقه قایقی ساده و برش بدون حجم اضافی این مدل برای پوشیدن زیر کت بلیزر یا ترنچ‌کت کاملاً مناسب است.',
      },
    ],
  },
  {
    id: 'poshak-leather-tote',
    title: 'کیف دستی چرم کلاسیک پوشاک من مدل Heritage',
    englishModel: 'POSHAK MAN Heritage Tote',
    brandName: 'POSHAK MAN',
    categoryId: 'accessories',
    categoryLabel: 'کیف، شال و اکسسوری',
    image: leatherToteImg,
    gallery: [leatherToteImg, silkScarfSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کیف دستی و دوشی ساختاریافته با قفل برنجی مات و فضای منظم برای وسایل روزمره و کاری.',
    fullDescription:
      'کیف Heritage با خطوط صاف هندسی، دسته مقاوم و قفل فلزی مات طراحی شده است تا در کنار مانتو و کت‌های مینیمال جلوه‌ای متین و کلاسیک ایجاد کند.',
    variants: [
      {
        id: 'tote-espresso',
        label: 'قهوه‌ای اسپرسو · سایز استاندارد',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#5A3E30',
        optionGroupLabel: 'ابعاد کیف',
        optionValue: '۳۲ × ۲۴ × ۱۱ سانتی‌متر',
        price: 3890000,
        originalPrice: 4400000,
        stock: 9,
        image: leatherToteImg,
      },
      {
        id: 'tote-black',
        label: 'مشکی مات · سایز استاندارد',
        colorName: 'مشکی مات',
        colorHex: '#1F1D1B',
        optionGroupLabel: 'ابعاد کیف',
        optionValue: '۳۲ × ۲۴ × ۱۱ سانتی‌متر',
        price: 3890000,
        stock: 5,
        image: leatherToteImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'چرم طبیعی فرآوری‌شده با بافت صاف' },
      { label: 'یراق و قفل', value: 'قفل دایره‌ای برنجی با آبکاری مات' },
      { label: 'بخش‌بندی داخلی', value: 'دو محفظه اصلی به همراه جیب زیپ‌دار داخلی' },
      { label: 'اقلام همراه', value: 'بند بلند قابل تنظیم و کاور پارچه‌ای نگهداری' },
    ],
    faqs: [
      {
        question: 'آیا تبلت یا دفتر روزانه داخل کیف جا می‌شود؟',
        answer: 'ابعاد ۳۲ سانتی‌متری کیف فضای کافی برای تبلت تا ۱۱ اینچ، کیف پول و لوازم ضروری روزانه دارد.',
      },
    ],
  },
  {
    id: 'poshak-trench-coat',
    title: 'ترنچ‌کت کلاسیک کمربنددار پوشاک من مدل London Sand',
    englishModel: 'POSHAK MAN Classic Trench Coat',
    brandName: 'POSHAK MAN',
    categoryId: 'coats-blazers',
    categoryLabel: 'مانتو و کت کلاسیک',
    image: trenchCoatSvg,
    gallery: [trenchCoatSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'مانتو و ترنچ‌کت دو ردیفه با کمربند هم‌رنگ پارچه و سرشانه کلاسیک برای بهار و پاییز.',
    fullDescription:
      'ترنچ‌کت London Sand با الهام از طراحی‌های کلاسیک، محافظت ملایم در برابر باد پاییزی و ظاهر مرتب برای استفاده روزمره شهری و اداری ارائه می‌دهد.',
    variants: [
      {
        id: 'trench-sand-m',
        label: 'بژ شنی · سایز M (۳۸-۴۰)',
        colorName: 'بژ شنی',
        colorHex: '#CBB398',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M (۳۸-۴۰)',
        price: 5600000,
        originalPrice: 6200000,
        stock: 6,
        image: trenchCoatSvg,
      },
      {
        id: 'trench-olive-l',
        label: 'زیتونی سنگی · سایز L (۴۰-۴۲)',
        colorName: 'زیتونی سنگی',
        colorHex: '#6E7058',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L (۴۰-۴۲)',
        price: 5600000,
        stock: 4,
        image: trenchCoatSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'گاباردین کتان ضدآب سبک' },
      { label: 'قد مانتو', value: '۱۰۸ سانتی‌متر (زیر زانو)' },
      { label: 'جزئیات طراحی', value: 'کمربند قابل تنظیم، سردوش و جیب مورب' },
    ],
    faqs: [
      {
        question: 'آیا برای روزهای بارانی سبک مناسب است؟',
        answer: 'بافت متراکم گاباردین کتان در برابر رطوبت و نم باران ملایم مقاومت قابل قبولی دارد.',
      },
    ],
  },
  {
    id: 'poshak-cashmere-knit',
    title: 'پلیور بافت ظریف یقه اسکی کشمیر پوشاک من',
    englishModel: 'POSHAK MAN Soft Cashmere Knit',
    brandName: 'POSHAK MAN',
    categoryId: 'knitwear',
    categoryLabel: 'بافت و پاییزه',
    image: cashmereKnitSvg,
    gallery: [cashmereKnitSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'بافت لطیف و سبک با یقه اسکی کش‌بافت و ضخامت متعادل مناسب لایه‌پوشی زیر کت.',
    fullDescription:
      'این پلیور بافت ظریف با الیاف گرم و سبک، بدون ایجاد حجم اضافه به‌راحتی زیر بلیزر و ترنچ‌کت پوشیده می‌شود و گرمای مطبوعی در روزهای خنک دارد.',
    variants: [
      {
        id: 'knit-oat-s',
        label: 'شیری جو دوسر · سایز S/M',
        colorName: 'شیری جو دوسر',
        colorHex: '#EFE4D6',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S / M (۳۶ تا ۴۰)',
        price: 2490000,
        originalPrice: 2850000,
        stock: 14,
        image: cashmereKnitSvg,
      },
      {
        id: 'knit-espresso-l',
        label: 'موکا تیره · سایز L/XL',
        colorName: 'موکا تیره',
        colorHex: '#6F5847',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L / XL (۴۰ تا ۴۴)',
        price: 2490000,
        stock: 8,
        image: cashmereKnitSvg,
      },
    ],
    specs: [
      { label: 'جنس بافت (نمونه)', value: 'ترکیب کشمیر و پشم مرینوس فوق‌لطیف' },
      { label: 'ضخامت', value: 'بافت ظریف چهارفصل خنک (Fine Gauge)' },
      { label: 'شستشو', value: 'شستشوی دستی با آب ولرم و خشک‌کردن روی سطح صاف' },
    ],
    faqs: [],
  },
  {
    id: 'poshak-pleated-skirt',
    title: 'دامن میدی پلیسه‌دار کلاسیک پوشاک من مدل Mocha Flow',
    englishModel: 'POSHAK MAN Mocha Pleated Skirt',
    brandName: 'POSHAK MAN',
    categoryId: 'trousers-skirts',
    categoryLabel: 'شلوار و دامن',
    image: pleatedSkirtSvg,
    gallery: [pleatedSkirtSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'دامن میدی با پیله‌های ظریف آکاردئونی، کمر صاف زیپ‌دار و حرکت نرم پارچه.',
    fullDescription:
      'دامن میدی Mocha Flow انتخابی کاربردی برای ست‌کردن با شومیز ابریشمی یا پلیور یقه اسکی است و حالت پیله‌های آن در استفاده روزمره حفظ می‌شود.',
    variants: [
      {
        id: 'skirt-mocha-std',
        label: 'موکا خاکستری · سایز M (۳۸-۴۰)',
        colorName: 'موکا خاکستری',
        colorHex: '#635347',
        optionGroupLabel: 'سایز نمونه',
        optionValue: 'M (۳۸-۴۰) · قد ۸۲ سانتی‌متر',
        price: 2380000,
        stock: 10,
        image: pleatedSkirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ‌حریر متراکم با آستر نخی سبک' },
      { label: 'نوع پیله', value: 'پلیسه پرس حرارتی ماندگار' },
      { label: 'بستن کمر', value: 'زیپ مخفی بغل با کمر ثابت' },
    ],
    faqs: [],
  },
  {
    id: 'poshak-tailored-vest',
    title: 'جلیقه کت‌وشلواری مینیمال پوشاک من مدل Linen Waistcoat',
    englishModel: 'POSHAK MAN Tailored Vest',
    brandName: 'POSHAK MAN',
    categoryId: 'coats-blazers',
    categoryLabel: 'مانتو و کت کلاسیک',
    image: tailoredVestSvg,
    gallery: [tailoredVestSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'جلیقه سه‌دکمه یقه هفت با برش پنس‌دار تمیز مناسب ست‌کردن روی شومیز و شلوار پیله‌دار.',
    fullDescription:
      'جلیقه Linen Waistcoat به تنهایی یا زیر کت بلیزر ظاهری ساختاریافته و مینیمال می‌سازد و برای استایل‌های اداری و نیمه‌رسمی طراحی شده است.',
    variants: [
      {
        id: 'vest-sand-std',
        label: 'کرم استخوانی · سایز M (۳۸-۴۰)',
        colorName: 'کرم استخوانی',
        colorHex: '#E8DFD5',
        optionGroupLabel: 'سایز نمونه',
        optionValue: 'M (۳۸-۴۰)',
        price: 2150000,
        originalPrice: 2450000,
        stock: 12,
        image: tailoredVestSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'لنین ترکیبی آستردار با ایستایی خوش‌فرم' },
      { label: 'تعداد دکمه', value: 'سه دکمه هم‌رنگ با جیب‌های فیلتابی' },
      { label: 'ست پیشنهادی', value: 'هماهنگ با شلوار Wide Tailored و شومیز عاجی' },
    ],
    faqs: [],
  },
  {
    id: 'poshak-cardigan-knit',
    title: 'کاردیگان دکمه‌دار پشمی پوشاک من مدل Warm Taupe',
    englishModel: 'POSHAK MAN Ribbed Cardigan',
    brandName: 'POSHAK MAN',
    categoryId: 'knitwear',
    categoryLabel: 'بافت و پاییزه',
    image: cardiganKnitSvg,
    gallery: [cardiganKnitSvg],
    hasVariants: true,
    shortDescription:
      'ژاکت بافت یقه هفت با دکمه‌های صدفی روشن و جیب‌های پاکتی کاربردی برای استایل روزمره.',
    fullDescription:
      'کاردیگان Warm Taupe گزینه‌ای نرم و راحت برای روزهای خنک و محیط‌های کاری است که هم به‌عنوان لایه رویی روی تیشرت نخی و هم زیر پالتو استفاده می‌شود.',
    variants: [
      {
        id: 'cardigan-taupe-s',
        label: 'نسکافه‌ای خاکی · سایز S/M',
        colorName: 'نسکافه‌ای خاکی',
        colorHex: '#8B735E',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S / M (۳۶ تا ۴۰)',
        price: 2790000,
        stock: 7,
        image: cardiganKnitSvg,
      },
      {
        id: 'cardigan-cream-l',
        label: 'کرم وانیلی · سایز L',
        colorName: 'کرم وانیلی',
        colorHex: '#EAE0D2',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L (۴۰-۴۲)',
        price: 2790000,
        stock: 5,
        image: cardiganKnitSvg,
      },
    ],
    specs: [
      { label: 'جنس بافت (نمونه)', value: 'پشم مرینوس و پنبه ارگانیک' },
      { label: 'یقه', value: 'یقه هفت کلاسیک با نوار دکمه‌خور' },
      { label: 'جیب', value: 'دو جیب پاکتی در جلو' },
    ],
    faqs: [],
  },
  {
    id: 'poshak-silk-scarf',
    title: 'شال ابریشمی حاشیه‌دار مینیمال پوشاک من',
    englishModel: 'POSHAK MAN Bordered Silk Scarf',
    brandName: 'POSHAK MAN',
    categoryId: 'accessories',
    categoryLabel: 'کیف، شال و اکسسوری',
    image: silkScarfSvg,
    gallery: [silkScarfSvg],
    hasVariants: false,
    shortDescription:
      'شال ابریشم مات سبک با قاب هندسی ظریف در حاشیه؛ مکمل مانتوها و کت‌های تک‌رنگ.',
    fullDescription:
      'این شال ابریشمی با رنگ‌آمیزی خنثی و دور دوز تمیز دستی طراحی شده است تا بدون شلوغی بصری، استایل کلاسیک و مینیمال شما را تکمیل کند.',
    variants: [
      {
        id: 'scarf-ivory-std',
        label: 'عاجی با حاشیه شتری',
        colorName: 'عاجی و شتری',
        colorHex: '#FAF6F0',
        optionGroupLabel: 'ابعاد شال',
        optionValue: '۷۰ × ۱۹۵ سانتی‌متر',
        price: 1290000,
        originalPrice: 1490000,
        stock: 18,
        image: silkScarfSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ابریشم توییل مات سبک و خوش‌ایست' },
      { label: 'ابعاد', value: '۷۰ × ۱۹۵ سانتی‌متر' },
      { label: 'دوردوزی', value: 'لبه‌دوزی ظریف و مقاوم' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
