/**
 * 🏢 B2BWorkspace — نموذج بيانات مساحة العمل التجارية
 *
 * يُستخدم للشركات والمؤسسات التي تحتاج لحساب "عروض التجارة"
 * والمخزون والديون التجارية بشكل احترافي.
 */

export interface B2BWorkspace {
  id: string;
  companyName: string;
  industry: 'retail' | 'manufacturing' | 'services' | 'real_estate';
  taxId?: string;
  
  // المخزون (Inventory)
  inventoryValueEGP: number;
  cashInHandEGP: number;
  receivablesEGP: number; // ديون جيدة للشركة لدى الغير
  
  // الخصومات (Liabilities)
  payableDebtsEGP: number; // ديون تجارية على الشركة للغير
  salariesReservedEGP: number; // رواتب محتجزة
  
  // إجمالي الوعاء الزكوي (Net Zakat Base)
  netBaseEGP: number;
  zakatDueEGP: number;
  
  lastUpdated: string;
}

export interface TradeAsset {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unitPriceEGP: number;
  totalMarketValueEGP: number;
}
