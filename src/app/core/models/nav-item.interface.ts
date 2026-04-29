export interface NavItem {
    readonly href: string;
    readonly label: string;
    readonly icon: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
    { href: '/zakat-calculator', label: 'مساحة العمل', icon: 'workspace' },
    { href: '/academy', label: ' فقه الزكاة', icon: 'book' },
    { href: '/pricing', label: 'الأسعار', icon: 'credit-card' },
    { href: '/contact', label: 'اتصل بنا', icon: 'mail' },
] as const;