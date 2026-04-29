import { Injectable, computed, signal } from '@angular/core';
import { AssetBlock, AuditLogEntry, AssetTypeConfig, ZakatKnowledge } from '../models/zakat.models';

@Injectable({
  providedIn: 'root'
})
export class ZakatStoreService {
  // 🟢 Core State
  blocks = signal<AssetBlock[]>([
    { id: '1', type: 'cash', label: 'النقود والسيولة', value: 0, currencyCode: 'EGP', icon: '💰', bgColor: '#f0fdf4', color: '#065f46' }
  ]);
  
  auditLog = signal<AuditLogEntry[]>([]);
  plan = signal<'individual' | 'business'>('individual');
  
  // UI State
  showUpgrade = signal<boolean>(false);
  showReport = signal<boolean>(false);
  activeBlockId = signal<string | null>(null);
  activeBlock = computed(() => this.blocks().find(b => b.id === this.activeBlockId()) || null);

  assetTypes: AssetTypeConfig[] = [
    { type: 'cash', label: 'سيولة نقدية', icon: '💰', color: '#065f46', bgColor: '#f0fdf4', description: 'تجب الزكاة في النقود إذا بلغت نصاباً وحال عليها الحول.' },
    { type: 'gold', label: 'ذهب وفضة', icon: '✨', color: '#92400e', bgColor: '#fffbeb', description: 'زكاة الحلي المدخر أو المسكوكات الذهبية.' },
    { type: 'trade-assets', label: 'عروض تجارة', icon: '🏪', color: '#1e40af', bgColor: '#eff6ff', description: 'البضائع المعدة للبيع يتم تقييمها بسعر السوق.', pro: true },
    { type: 'stocks', label: 'أسهم ومحافظ', icon: '📈', color: '#3730a3', bgColor: '#eef2ff', description: 'الأسهم في الشركات المدرجة.', pro: true }
  ];

  // 🟡 Computed Values
  nisabValueEGP = signal<number>(272000); // Dynamic fallback
  nisabProgress = computed(() => {
    const total = this.totalValue();
    const nisab = this.nisabValueEGP();
    if (nisab === 0) return 0;
    return Math.min((total / nisab) * 100, 100);
  });
  hasReachedNisab = computed(() => this.totalValue() >= this.nisabValueEGP());

  totalValue = computed(() => {
    return this.blocks().reduce((acc, b) => acc + (b.valueEGP || 0), 0);
  });

  totalZakat = computed(() => {
    return this.blocks().reduce((acc, b) => acc + (b.zakatEGP || 0), 0);
  });

  grandTotal = computed(() => this.totalZakat());
  finalZakat = computed(() => this.totalZakat());

  zakatRules = computed(() => {
    return {
      percentage: '2.5%',
      nisab: this.nisabValueEGP(),
      currency: 'ج.م',
      zakat_recipients: [
        { id: '1', label: 'الفقراء والمساكين', description: 'الأشد احتياجاً للغذاء والكساء.', icon: '🏠' },
        { id: '2', label: 'الغارمون', description: 'المدينون في غير معصية.', icon: '⚖️' },
        { id: '3', label: 'في سبيل الله', description: 'الدعوة والجهاد والمصالح العامة.', icon: '🛡️' },
        { id: '4', label: 'ابن السبيل', description: 'المسافر المنقطع عن ماله.', icon: '🌍' }
      ],
      knowledge: {
        welcome: { 
          title: 'أهلاً بك في نِصاب', 
          content: 'نحن هنا لمساعدتك في حساب زكاتك بدقة شرعية.',
          hadith: 'ما نقص مال من صدقة',
          hadith_source: 'رواه مسلم',
          quran: 'وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ',
          quran_source: 'سورة البقرة'
        },
        cash: { title: 'زكاة مالك', content: 'تجب الزكاة في الأموال النقدية إذا بلغت النصاب وحال عليها الحول.', evidence: 'آتُوا الزَّكَاةَ', explanation: 'تجب الزكاة في كل مال نقدي فائض عن الحاجة الأصلية.', hadith: 'في الرقة ربع العشر', hadith_source: 'صحيح البخاري' },
        gold: { title: 'زكاة الذهب', content: 'النصاب 85 جرام ذهب والقدر الواجب 2.5%.', evidence: 'حديث الذهب', explanation: 'يشمل الذهب المدخر والسبائك والمشغولات الذهبية التي بلغت النصاب.', hadith: 'ليس في أقل من خمس أواق من الورق صدقة', hadith_source: 'متفق عليه' },
        trade: { title: 'عروض التجارة', content: 'تقيم البضاعة بسعر البيع وقت الزكاة.', evidence: 'فقه التجارة', explanation: 'كل ما أعد للبيع والشراء لأجل الربح.', hadith: 'كان رسول الله يأمرنا أن نخرج الصدقة من الذي نعده للبيع', hadith_source: 'رواه أبو داود' },
        fitr: { title: 'زكاة الفطر', content: 'واجبة على كل مسلم عن نفسه وعمن يعول.', evidence: 'حديث ابن عمر', explanation: 'طهرة للصائم من اللغو والرفث وطعمة للمساكين.', hadith: 'فرض رسول الله زكاة الفطر صاعاً من تمر', hadith_source: 'متفق عليه' }
      } as Record<string, ZakatKnowledge>
    };
  });

  // 🔵 Methods
  addBlock(block: any) {
    this.blocks.update(prev => [...prev, block as AssetBlock]);
    this.logAction('CREATE', 'blocks', null, block);
  }

  loadBlocks(blocks: AssetBlock[]) {
     this.blocks.set(blocks);
  }

  removeBlock(id: string) {
    this.blocks.update(prev => prev.filter(b => b.id !== id));
    if (this.activeBlockId() === id) {
      this.activeBlockId.set(null);
    }
    this.logAction('DELETE', 'blocks', null, { id });
  }

  selectBlock(id: string) {
    this.activeBlockId.set(id);
  }

  updateBlock(id: string, updates: Partial<AssetBlock>) {
    const oldBlock = this.blocks().find(b => b.id === id);
    this.blocks.update(prev => prev.map(b => {
      if (b.id === id) {
        const updated = { ...b, ...updates };
        // Backfill calculated fields for UI
        let currentEGP = (updated.value || 0) * (updated.exchangeRate || 1);
        
        // 🦄 Unicorn: Dead-Stock Depreciator (US6)
        if (updated.type === 'trade' && updated.depreciationRate && updated.depreciationRate > 0) {
          const discount = currentEGP * (updated.depreciationRate / 100);
          currentEGP -= discount;
        }
        
        updated.valueEGP = currentEGP;

        // 🦄 Unicorn: Subtract purification (US4)
        const taxableBase = updated.valueEGP - (updated.purificationAmount || 0);
        updated.zakatEGP = Math.max(0, taxableBase * 0.025);
        
        return updated;
      }
      return b;
    }));
    this.logAction('UPDATE', `block:${id}`, oldBlock, updates);
  }

  private logAction(actionType: AuditLogEntry['actionType'], fieldName: string, oldValue: any, newValue: any) {
    const entry: AuditLogEntry = {
      id: Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toISOString(),
      actionType,
      fieldName,
      oldValue,
      newValue
    };
    this.auditLog.update(prev => [entry, ...prev].slice(0, 50)); 
  }
}
