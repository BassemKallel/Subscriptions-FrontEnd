export interface Payment {
    id: string;
    subscriptionId: string;
    amount: number;
    paymentDate: string;
    subscriptionName?: string; // Enriched by backend
    category?: string;         // Enriched by backend
}
