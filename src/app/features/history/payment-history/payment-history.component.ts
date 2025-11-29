import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaymentService } from '../../../core/services/payment.service';
import { SubscriptionService } from '../../../core/services/subscription.service';
import { Payment, Subscription } from '../../../core/models';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { heroPlus, heroMagnifyingGlass, heroFunnel } from '@ng-icons/heroicons/outline';
import { ConfirmationModalComponent } from '../../../shared/components/confirmation-modal/confirmation-modal.component';

@Component({
    selector: 'app-payment-history',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        NgIconComponent,
        ConfirmationModalComponent
    ],
    viewProviders: [provideIcons({ heroPlus, heroMagnifyingGlass, heroFunnel })],
    templateUrl: './payment-history.component.html',
    styleUrl: './payment-history.component.css'
})
export class PaymentHistoryComponent implements OnInit {
    payments = signal<Payment[]>([]);
    filteredPayments = signal<Payment[]>([]);
    subscriptions = signal<Subscription[]>([]);
    isLoading = signal(true);
    errorMessage = signal<string | null>(null);

    searchQuery = signal('');

    // Payment Modal State
    isPaymentModalOpen = signal(false);
    selectedSubscriptionId = signal<string>('');

    // Confirmation Modal State
    isConfirmModalOpen = signal(false);

    // Computed stats
    totalSpent = signal(0);
    nextPaymentAmount = signal(0);

    constructor(
        private paymentService: PaymentService,
        private subscriptionService: SubscriptionService
    ) { }

    ngOnInit(): void {
        this.loadPayments();
        this.loadSubscriptions();
    }

    loadPayments(): void {
        this.isLoading.set(true);
        this.errorMessage.set(null);

        this.paymentService.getAllPayments().subscribe({
            next: (data) => {
                this.payments.set(data);
                this.filteredPayments.set(data);
                this.calculateStats(data);
                this.isLoading.set(false);
            },
            error: (error) => {
                this.errorMessage.set('Failed to load payment history');
                this.isLoading.set(false);
                console.error('Error loading payments:', error);
            }
        });
    }

    loadSubscriptions(): void {
        this.subscriptionService.getAll().subscribe({
            next: (data) => {
                this.subscriptions.set(data);
            },
            error: (error) => {
                console.error('Error loading subscriptions:', error);
            }
        });
    }

    calculateStats(payments: Payment[]): void {
        // Calculate total spent (last 30 days)
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const recentPayments = payments.filter(p =>
            new Date(p.paymentDate) >= thirtyDaysAgo
        );

        const total = recentPayments.reduce((sum, p) => sum + p.amount, 0);
        this.totalSpent.set(total);
    }

    onSearch(): void {
        const query = this.searchQuery().toLowerCase();
        const filtered = this.payments().filter(payment =>
            (payment.subscriptionName || '').toLowerCase().includes(query)
        );
        this.filteredPayments.set(filtered);
    }

    openPaymentModal(): void {
        this.selectedSubscriptionId.set('');
        this.isPaymentModalOpen.set(true);
    }

    closePaymentModal(): void {
        this.isPaymentModalOpen.set(false);
        this.selectedSubscriptionId.set('');
    }

    initiatePayment(): void {
        if (this.selectedSubscriptionId()) {
            this.isConfirmModalOpen.set(true);
            this.isPaymentModalOpen.set(false);
        }
    }

    confirmPayment(): void {
        const subId = this.selectedSubscriptionId();
        if (subId) {
            this.subscriptionService.markAsPaid(subId).subscribe({
                next: () => {
                    this.closeConfirmModal();
                    this.loadPayments();
                },
                error: (error) => {
                    console.error('Error marking as paid:', error);
                    this.errorMessage.set('Failed to record payment');
                    this.closeConfirmModal();
                }
            });
        }
    }

    closeConfirmModal(): void {
        this.isConfirmModalOpen.set(false);
        this.selectedSubscriptionId.set('');
    }

    formatDate(dateString: string): string {
        return new Intl.DateTimeFormat('fr-FR', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        }).format(new Date(dateString));
    }

    getCategoryBadgeColor(category?: string): string {
        if (!category) return 'bg-gray-100 text-gray-700';

        const colorMap: Record<string, string> = {
            'Entertainment': 'bg-purple-100 text-purple-700',
            'Work': 'bg-blue-100 text-blue-700',
            'Utilities': 'bg-green-100 text-green-700',
            'Health': 'bg-red-100 text-red-700',
            'Education': 'bg-yellow-100 text-yellow-700',
            'Other': 'bg-gray-100 text-gray-700'
        };
        return colorMap[category] || colorMap['Other'];
    }

    exportData(): void {
        // Placeholder for export functionality
        alert('Export functionality would be implemented here');
    }
}
