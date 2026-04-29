export interface Currency {
    readonly code: string;
    readonly symbol: string;
    readonly flag: string;
    readonly nameAr: string;
    readonly rate: number;
    readonly locale: string; // for Intl.NumberFormat
}

export const CURRENCIES: readonly Currency[] = [
    { code: 'EGP', symbol: 'ج.م', flag: '🇪🇬', nameAr: 'جنيه مصري', rate: 1, locale: 'ar-EG' },
    { code: 'SAR', symbol: 'ر.س', flag: '🇸🇦', nameAr: 'ريال سعودي', rate: 0.078, locale: 'ar-SA' },
    { code: 'USD', symbol: '$', flag: '🇺🇸', nameAr: 'دولار أمريكي', rate: 0.021, locale: 'en-US' },
    { code: 'EUR', symbol: '€', flag: '🇪🇺', nameAr: 'يورو', rate: 0.019, locale: 'de-DE' },
    { code: 'AED', symbol: 'د.إ', flag: '🇦🇪', nameAr: 'درهم إماراتي', rate: 0.077, locale: 'ar-AE' },
    { code: 'KWD', symbol: 'د.ك', flag: '🇰🇼', nameAr: 'دينار كويتي', rate: 0.0064, locale: 'ar-KW' },
    { code: 'QAR', symbol: 'ر.ق', flag: '🇶🇦', nameAr: 'ريال قطري', rate: 0.076, locale: 'ar-QA' },
    { code: 'BHD', symbol: 'د.ب', flag: '🇧🇭', nameAr: 'دينار بحريني', rate: 0.0079, locale: 'ar-BH' },
    { code: 'OMR', symbol: 'ر.ع', flag: '🇴🇲', nameAr: 'ريال عماني', rate: 0.0081, locale: 'ar-OM' },
    { code: 'JOD', symbol: 'د.أ', flag: '🇯🇴', nameAr: 'دينار أردني', rate: 0.015, locale: 'ar-JO' },
    { code: 'TRY', symbol: '₺', flag: '🇹🇷', nameAr: 'ليرة تركية', rate: 0.68, locale: 'tr-TR' },
    { code: 'GBP', symbol: '£', flag: '🇬🇧', nameAr: 'جنيه إسترليني', rate: 0.016, locale: 'en-GB' },
] as const;