export enum SubscriptionStatus {
    ACTIVE = 'active',
    CANCELLED = 'cancelled',
    EXPIRING_SOON = 'expiring_soon'
}

export interface Subscription {
    id: string; // Mapped from _id
    name: string;
    price: number;
    cycle: 'monthly' | 'yearly';
    category: string;
    startDate: string; // ISO Date string
    nextPaymentDate: string; // ISO Date string
    userId: string;
    isActive?: boolean;
}

export interface CreateSubscriptionDto {
    name: string;
    price: number;
    cycle: 'monthly' | 'yearly';
    category: string;
    startDate: string;
}

export interface UpdateSubscriptionDto {
    name?: string;
    price?: number;
    cycle?: 'monthly' | 'yearly';
    category?: string;
    isActive?: boolean;
}
