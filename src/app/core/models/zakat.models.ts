export type AssetType = 'cash' | 'gold' | 'silver' | 'trade' | 'trade-assets' | 'stocks' | 'agriculture' | 'livestock' | 'zakat_fitr';

export interface AssetBlock {
  id: string;
  type: AssetType;
  label: string;
  value: number;
  currencyCode: 'EGP' | 'USD' | 'EUR' | 'SAR';
  exchangeRate?: number;
  
  // UI Properties
  icon?: string;
  color?: string;
  bgColor?: string;
  
  // Calculated Properties (for backward compatibility/display)
  valueEGP?: number;
  zakatEGP?: number;
  
  // Gold/Silver Specific
  carat?: '18' | '21' | '24';
  weightGrams?: number;
  
  // Trade Assets Specific
  amountEGP?: number;
  
  // Agriculture Specific
  weightKg?: number;
  irrigated?: boolean;
  
  // Livestock Specific
  animalType?: 'sheep' | 'cows' | 'camels';
  count?: number;
  
  // Zakat Fitr Specific
  persons?: number;

  // 🦄 Unicorn Features
  purificationAmount? : number; // Tathheer (Bank interest to exclude)
  depreciationRate?: number; // Dead-stock reduction (0.0 to 1.0)
  isDeadStock?: boolean;
}

export interface ZakatState {
  blocks: AssetBlock[];
  auditLog: AuditLogEntry[];
  plan: 'individual' | 'business';
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actionType: 'CREATE' | 'UPDATE' | 'DELETE' | 'SYSTEM_UPDATE';
  fieldName: string;
  oldValue: any;
  newValue: any;
  userId?: string;
}

export interface AssetTypeConfig {
  type: AssetType;
  label: string;
  icon: string;
  color: string;
  bgColor: string;
  description: string;
  pro?: boolean;
}

export interface ZakatKnowledge {
  title: string;
  content: string;
  evidence?: string;
  hadith?: string;
  hadith_source?: string;
  quran?: string;
  quran_source?: string;
  explanation?: string;
}

export interface Article {
  slug: string;
  title: string;
  category: string;
  content: string;
  icon: string;
  readTime?: string;
  excerpt?: string;
}

export const ACADEMY_ARTICLES: Article[] = [
  { slug: 'zakat-intro', title: 'مقدمة في الزكاة', category: 'basics', content: 'الزكاة هي الركن الثالث من أركان الإسلام...', icon: '📖', readTime: '5 دقائق', excerpt: 'تعرف على أساسيات الزكاة...' },
  { slug: 'nisab-logic', title: 'كيفية حساب النصاب', category: 'calculations', content: 'النصاب هو ما يعادل 85 جرام من الذهب عيار 24...', icon: '📐', readTime: '7 دقائق', excerpt: 'كيف تحسب نصاب مالك بالذهب والفضة...' }
];
