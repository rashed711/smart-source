
import React from 'react';
import { Smartphone, ShieldCheck, Zap, Settings } from 'lucide-react';
import { Product, Feature, Brand, NavLink, SocialLink, ContactInfo } from './types';

export const COLORS = {
  techBlue: '#0055FF',
  lightBlue: '#E0F2FE',
  silver: '#F8FAFC',
  white: '#FFFFFF',
  dark: '#1E293B'
};

// --- بيانات التواصل الأساسية ---
export const CONTACT_DATA: ContactInfo = {
  phone: '01040604406',
  phoneDisplay: '01040604406',
  email: 'info@smartsource-eg.com',
  address: 'القاهرة، جمهورية مصر العربية',
  workingHours: 'يومياً: 10:00 ص - 10:00 م',
  whatsapp: '201040604406'
};

// --- روابط التنقل ---
export const NAV_LINKS: NavLink[] = [
  { name: 'الرئيسية', href: '#home' },
  { name: 'عن الشركة', href: '#about' },
  { name: 'هواتف', href: '#mobiles' },
  { name: 'عناية شخصية', href: '#personal-care' },
  { name: 'منزل ذكي', href: '#smart-home' },
  { name: 'تكييفات', href: '#ac' },
];

// --- روابط التواصل الاجتماعي ---
export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'facebook', url: 'https://facebook.com' },
  { platform: 'instagram', url: 'https://instagram.com' },
  { platform: 'twitter', url: 'https://twitter.com' }
];

// --- العلامات التجارية (شركاء النجاح) - تحديث الشعارات بجودة عالية ---
export const BRANDS: Brand[] = [
  { name: 'LG', logo: '/images/partners/006.jpg' },
  { name: 'Samsung', logo: '/images/partners/005.jpg' },
  { name: 'Gree', logo: '/images/partners/003.jpg' },
  { name: 'Daikin', logo: '/images/partners/002.jpg' },
  { name: 'York', logo: '/images/partners/004.jpg' },
  { name: 'Carrier', logo: '/images/partners/001.jpg' }
];

// --- المنتجات ---
export const MOBILE_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "هواتف الفئة الرائدة",
    description: "أحدث ما توصلت إليه تكنولوجيا الهواتف الذكية، شاشات فائقة الدقة ومعالجات جبارة لأداء لا يضاهى.",
    image: "/images/products/mobiles/flagship-phones.jpg",
    tag: "جديد"
  },
  {
    id: 2,
    name: "هواتف الفئة المتوسطة",
    description: "توازن مثالي بين السعر والأداء، كاميرات احترافية وبطاريات تدوم طويلاً لتناسب استخدامك اليومي.",
    image: "/images/products/mobiles/midrange-phones.jpg",
    tag: "الأكثر طلباً"
  },
  {
    id: 3,
    name: "سماعات لاسلكية ذكية",
    description: "تجربة صوتية غامرة مع تقنيات إلغاء الضجيج المتقدمة واتصال سلس بجميع أجهزتك.",
    image: "/images/products/mobiles/wireless-earbuds.jpg"
  },
  {
    id: 4,
    name: "ملحقات الشحن السريع",
    description: "حلول شحن ذكية وآمنة تدعم تقنيات الشحن السريع لحماية أجهزتك وتوفير وقتك.",
    image: "/images/products/mobiles/fast-chargers.jpg"
  }
];

export const PERSONAL_CARE: Product[] = [
  {
    id: 5,
    name: "ماكينة حلاقة ذكية",
    description: "حلاقة دقيقة ومريحة تناسب الاستخدام اليومي الرطب والجاف.",
    image: "/images/products/personal-care/smart-shaver.jpg",
    tag: "رجالي"
  },
  {
    id: 6,
    name: "جهاز تنظيف البشرة",
    description: "تقنية الموجات الصوتية لنضارة دائمة وتنظيف عميق للمسام.",
    image: "/images/products/personal-care/skin-cleanser.jpg",
    tag: "حريمي"
  },
  {
    id: 101,
    name: "جهاز ليزر منزلي IPL",
    description: "إزالة شعر آمنة وفعالة في المنزل بتقنية الضوء النبضي المكثف.",
    image: "/images/products/personal-care/ipl-laser.jpg",
    tag: "بريميوم"
  },
  {
    id: 102,
    name: "فرشاة أسنان ذكية",
    description: "عناية فائقة بالأسنان مع مستشعرات ضغط واتصال بالتطبيق.",
    image: "/images/products/personal-care/smart-toothbrush.jpg"
  }
];

export const SMART_HOME: Product[] = [
  {
    id: 7,
    name: "مكنسة روبوت ذكية",
    description: "كنس ومسح ذكي مع نظام رسم خرائط الليزر المتقدم.",
    image: "/images/products/smart-home/robot-vacuum.jpg"
  },
  {
    id: 8,
    name: "قلاية هوائية ديجيتال",
    description: "أكل صحي بلمسة زر واحدة بسعة كبيرة وشاشة لمس.",
    image: "/images/products/smart-home/air-fryer.jpg"
  }
];

export const FEATURES: Feature[] = [
  {
    id: 1,
    title: "جودة مضمونة",
    description: "نختار أفضل الماركات العالمية لضمان رضاكم.",
    icon: <ShieldCheck className="w-8 h-8 text-blue-600" />
  },
  {
    id: 2,
    title: "أسعار مدروسة",
    description: "توازن مثالي بين القيمة والتكلفة.",
    icon: <Zap className="w-8 h-8 text-blue-600" />
  },
  {
    id: 3,
    title: "دعم فني متخصص",
    description: "فريقنا معك دائماً للإجابة على استفساراتك.",
    icon: <Settings className="w-8 h-8 text-blue-600" />
  },
  {
    id: 4,
    title: "تجربة شراء ذكية",
    description: "سهولة في الطلب وسرعة في التوصيل.",
    icon: <Smartphone className="w-8 h-8 text-blue-600" />
  }
];
