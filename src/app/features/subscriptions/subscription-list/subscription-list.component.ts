import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SubscriptionService } from '../../../core/services/subscription.service';
import { Subscription, CreateSubscriptionDto, UpdateSubscriptionDto, SubscriptionStatus } from '../../../core/models';
import { SubscriptionModalComponent } from '../subscription-modal/subscription-modal.component';
import { ConfirmationModalComponent } from '../../../shared/components/confirmation-modal/confirmation-modal.component';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import {
    heroPencilSquare,
    heroTrash,
    heroCheckCircle,
    heroPlus,
    heroGlobeAlt
} from '@ng-icons/heroicons/outline';
import {
    simpleNetflix,
    simpleSpotify,
    simpleApple,
    simpleGoogle,
    simpleYoutube,
    simpleDropbox,
    simpleSlack,
    simpleZoom,
    simpleGithub,
    simpleGitlab,
    simpleBitbucket,
    simpleTrello,
    simpleAsana,
    simpleNotion,
    simpleFigma,
    simpleCanva,
    simpleFacebook,
    simpleInstagram,
    simpleTiktok,
    simpleSnapchat,
    simpleWhatsapp,
    simpleTelegram,
    simpleSignal,
    simpleDiscord,
    simpleSteam,
    simplePlaystation,
    simpleTwitch,
    simplePatreon
} from '@ng-icons/simple-icons';

@Component({
    selector: 'app-subscription-list',
    standalone: true,
    imports: [
        CommonModule,
        SubscriptionModalComponent,
        ConfirmationModalComponent,
        NgIconComponent
    ],
    viewProviders: [
        provideIcons({
            heroPencilSquare,
            heroTrash,
            heroCheckCircle,
            heroPlus,
            heroGlobeAlt,
            simpleNetflix,
            simpleSpotify,
            simpleApple,
            simpleGoogle,
            simpleYoutube,
            simpleDropbox,
            simpleSlack,
            simpleZoom,
            simpleGithub,
            simpleGitlab,
            simpleBitbucket,
            simpleTrello,
            simpleAsana,
            simpleNotion,
            simpleFigma,
            simpleCanva,
            simpleFacebook,
            simpleInstagram,
            simpleTiktok,
            simpleSnapchat,
            simpleWhatsapp,
            simpleTelegram,
            simpleSignal,
            simpleDiscord,
            simpleSteam,
            simplePlaystation,
            simpleTwitch,
            simplePatreon
        })
    ],
    templateUrl: './subscription-list.component.html',
    styleUrl: './subscription-list.component.css'
})
export class SubscriptionListComponent implements OnInit {
    subscriptions = signal<Subscription[]>([]);
    isLoading = signal(true);
    errorMessage = signal<string | null>(null);

    isModalOpen = signal(false);
    selectedSubscription = signal<Subscription | null>(null);

    // Delete Confirmation State
    isDeleteModalOpen = signal(false);
    subscriptionToDelete = signal<Subscription | null>(null);

    constructor(private subscriptionService: SubscriptionService) { }

    ngOnInit(): void {
        this.loadSubscriptions();
    }

    loadSubscriptions(): void {
        this.isLoading.set(true);
        this.errorMessage.set(null);

        this.subscriptionService.getAll().subscribe({
            next: (data) => {
                this.subscriptions.set(data);
                this.isLoading.set(false);
            },
            error: (error) => {
                this.errorMessage.set('Failed to load subscriptions');
                this.isLoading.set(false);
                console.error('Error loading subscriptions:', error);
            }
        });
    }

    openAddModal(): void {
        this.selectedSubscription.set(null);
        this.isModalOpen.set(true);
    }

    openEditModal(subscription: Subscription): void {
        this.selectedSubscription.set(subscription);
        this.isModalOpen.set(true);
    }

    closeModal(): void {
        this.isModalOpen.set(false);
        this.selectedSubscription.set(null);
    }

    onSave(data: CreateSubscriptionDto | { id: string; data: UpdateSubscriptionDto }): void {
        if ('id' in data) {
            // Update existing subscription
            this.subscriptionService.update(data.id, data.data).subscribe({
                next: () => {
                    this.closeModal();
                    this.loadSubscriptions();
                },
                error: (error) => {
                    console.error('Error updating subscription:', error);
                    this.errorMessage.set('Failed to update subscription');
                }
            });
        } else {
            // Create new subscription
            this.subscriptionService.create(data).subscribe({
                next: () => {
                    this.closeModal();
                    this.loadSubscriptions();
                },
                error: (error) => {
                    console.error('Error creating subscription:', error);
                    this.errorMessage.set('Failed to create subscription');
                }
            });
        }
    }

    deleteSubscription(subscription: Subscription): void {
        this.subscriptionToDelete.set(subscription);
        this.isDeleteModalOpen.set(true);
    }

    confirmDelete(): void {
        const subscription = this.subscriptionToDelete();
        if (subscription) {
            this.subscriptionService.delete(subscription.id).subscribe({
                next: () => {
                    this.closeDeleteModal();
                    this.loadSubscriptions();
                },
                error: (error) => {
                    console.error('Error deleting subscription:', error);
                    this.errorMessage.set('Failed to delete subscription');
                    this.closeDeleteModal();
                }
            });
        }
    }

    closeDeleteModal(): void {
        this.isDeleteModalOpen.set(false);
        this.subscriptionToDelete.set(null);
    }

    formatDate(dateString: string): string {
        return new Intl.DateTimeFormat('fr-FR', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        }).format(new Date(dateString));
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

    getIconName(name: string): string {
        const lowerName = name.toLowerCase();
        if (lowerName.includes('netflix')) return 'simpleNetflix';
        if (lowerName.includes('spotify')) return 'simpleSpotify';
        if (lowerName.includes('apple')) return 'simpleApple';
        if (lowerName.includes('google')) return 'simpleGoogle';
        if (lowerName.includes('youtube')) return 'simpleYoutube';
        if (lowerName.includes('dropbox')) return 'simpleDropbox';
        if (lowerName.includes('slack')) return 'simpleSlack';
        if (lowerName.includes('zoom')) return 'simpleZoom';
        if (lowerName.includes('github')) return 'simpleGithub';
        if (lowerName.includes('gitlab')) return 'simpleGitlab';
        if (lowerName.includes('bitbucket')) return 'simpleBitbucket';
        if (lowerName.includes('trello')) return 'simpleTrello';
        if (lowerName.includes('asana')) return 'simpleAsana';
        if (lowerName.includes('notion')) return 'simpleNotion';
        if (lowerName.includes('figma')) return 'simpleFigma';
        if (lowerName.includes('canva')) return 'simpleCanva';
        if (lowerName.includes('facebook')) return 'simpleFacebook';
        if (lowerName.includes('instagram')) return 'simpleInstagram';
        if (lowerName.includes('tiktok')) return 'simpleTiktok';
        if (lowerName.includes('snapchat')) return 'simpleSnapchat';
        if (lowerName.includes('whatsapp')) return 'simpleWhatsapp';
        if (lowerName.includes('telegram')) return 'simpleTelegram';
        if (lowerName.includes('signal')) return 'simpleSignal';
        if (lowerName.includes('discord')) return 'simpleDiscord';
        if (lowerName.includes('steam')) return 'simpleSteam';
        if (lowerName.includes('playstation')) return 'simplePlaystation';
        if (lowerName.includes('twitch')) return 'simpleTwitch';
        if (lowerName.includes('patreon')) return 'simplePatreon';

        return 'heroGlobeAlt'; // Default icon
    }

    getSubscriptionStatus(subscription: Subscription): SubscriptionStatus {
        if (subscription.isActive === false) {
            return SubscriptionStatus.CANCELLED;
        }

        const today = new Date();
        const nextPayment = new Date(subscription.nextPaymentDate);
        const diffTime = nextPayment.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays >= 0 && diffDays <= 3) {
            return SubscriptionStatus.EXPIRING_SOON;
        }

        return SubscriptionStatus.ACTIVE;
    }

    getStatusBadgeColor(status: SubscriptionStatus): string {
        switch (status) {
            case SubscriptionStatus.ACTIVE:
                return 'bg-green-100 text-green-700';
            case SubscriptionStatus.CANCELLED:
                return 'bg-red-100 text-red-700';
            case SubscriptionStatus.EXPIRING_SOON:
                return 'bg-orange-100 text-orange-700';
            default:
                return 'bg-gray-100 text-gray-700';
        }
    }

    getStatusLabel(status: SubscriptionStatus): string {
        switch (status) {
            case SubscriptionStatus.ACTIVE:
                return 'Actif';
            case SubscriptionStatus.CANCELLED:
                return 'Résilié';
            case SubscriptionStatus.EXPIRING_SOON:
                return 'Expire bientôt';
            default:
                return 'Inconnu';
        }
    }
}
