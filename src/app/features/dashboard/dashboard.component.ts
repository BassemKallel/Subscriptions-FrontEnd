import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { SubscriptionService } from '../../core/services/subscription.service';
import { Subscription } from '../../core/models';

import { Chart, ChartConfiguration, registerables } from 'chart.js';

// Register Chart.js components
Chart.register(...registerables);

interface CategoryData {
    category: string;
    total: number;
    percentage: number;
    color: string;
}

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [
        CommonModule,
        RouterLink
    ],
    templateUrl: './dashboard.component.html',
    styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
    subscriptions = signal<Subscription[]>([]);
    upcomingPayments = signal<Subscription[]>([]);
    isLoading = signal(true);
    errorMessage = signal<string | null>(null);

    private chart: Chart | null = null;
    private readonly CATEGORY_COLORS: Record<string, string> = {
        'Entertainment': '#8b5cf6',
        'Work': '#3b82f6',
        'Utilities': '#10b981',
        'Health': '#ef4444',
        'Education': '#f59e0b',
        'Other': '#6b7280'
    };

    // Computed KPIs
    totalMonthlyCost = computed(() => {
        return this.subscriptions().reduce((total, sub) => {
            const monthlyPrice = sub.cycle === 'yearly' ? sub.price / 12 : sub.price;
            return total + monthlyPrice;
        }, 0);
    });

    totalSubscriptions = computed(() => this.subscriptions().length);

    nextPayment = computed(() => {
        const upcoming = this.upcomingPayments();
        if (upcoming.length === 0) return null;

        // Find the subscription with the earliest next payment date
        const earliest = upcoming.reduce((prev, current) => {
            return new Date(current.nextPaymentDate) < new Date(prev.nextPaymentDate) ? current : prev;
        });

        return {
            amount: earliest.price,
            date: new Date(earliest.nextPaymentDate),
            name: earliest.name
        };
    });

    categoryData = computed(() => {
        const subs = this.subscriptions();
        const categoryTotals: Record<string, number> = {};

        // Calculate totals by category
        subs.forEach(sub => {
            const monthlyPrice = sub.cycle === 'yearly' ? sub.price / 12 : sub.price;
            categoryTotals[sub.category] = (categoryTotals[sub.category] || 0) + monthlyPrice;
        });

        const total = Object.values(categoryTotals).reduce((sum, val) => sum + val, 0);

        // Convert to array with percentages
        const data: CategoryData[] = Object.entries(categoryTotals).map(([category, amount]) => ({
            category,
            total: amount,
            percentage: total > 0 ? (amount / total) * 100 : 0,
            color: this.CATEGORY_COLORS[category] || this.CATEGORY_COLORS['Other']
        }));

        return data.sort((a, b) => b.total - a.total);
    });

    constructor(
        private subscriptionService: SubscriptionService,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.loadData();
    }

    loadData(): void {
        this.isLoading.set(true);
        this.errorMessage.set(null);

        // Load all subscriptions
        this.subscriptionService.getAll().subscribe({
            next: (data) => {
                this.subscriptions.set(data);
                this.isLoading.set(false);

                // Update chart after data is loaded
                setTimeout(() => this.createChart(), 100);
            },
            error: (error) => {
                this.errorMessage.set('Failed to load subscriptions');
                this.isLoading.set(false);
                console.error('Error loading subscriptions:', error);
            }
        });

        // Load upcoming payments
        this.subscriptionService.getUpcoming().subscribe({
            next: (data) => {
                this.upcomingPayments.set(data.slice(0, 5)); // Show only top 5
            },
            error: (error) => {
                console.error('Error loading upcoming payments:', error);
            }
        });
    }

    createChart(): void {
        const canvas = document.getElementById('categoryChart') as HTMLCanvasElement;
        if (!canvas) return;

        // Destroy existing chart if it exists
        if (this.chart) {
            this.chart.destroy();
        }

        const data = this.categoryData();

        const config: ChartConfiguration<'doughnut'> = {
            type: 'doughnut',
            data: {
                labels: data.map(d => d.category),
                datasets: [{
                    data: data.map(d => d.total),
                    backgroundColor: data.map(d => d.color),
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            font: {
                                size: 12
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: (context) => {
                                const label = context.label || '';
                                const value = context.parsed || 0;
                                return `${label}: €${value.toFixed(2)}`;
                            }
                        }
                    }
                }
            }
        };

        this.chart = new Chart(canvas, config);
    }

    formatDate(date: string | Date): string {
        const dateObj = typeof date === 'string' ? new Date(date) : date;
        return new Intl.DateTimeFormat('fr-FR', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        }).format(dateObj);
    }

    getCategoryBadgeColor(category: string): string {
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

    navigateToSubscriptions(): void {
        this.router.navigate(['/subscriptions']);
    }
}

