import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import {
    heroChartPie,
    heroPlusCircle,
    heroCreditCard,
    heroClock,
    heroCog,
    heroArrowRightOnRectangle,
    heroUser
} from '@ng-icons/heroicons/outline';

interface NavItem {
    label: string;
    route: string;
    icon: string;
}

@Component({
    selector: 'app-sidebar',
    standalone: true,
    imports: [
        CommonModule,
        RouterLink,
        RouterLinkActive,
        NgIconComponent
    ],
    viewProviders: [
        provideIcons({
            heroChartPie,
            heroPlusCircle,
            heroCreditCard,
            heroClock,
            heroCog,
            heroArrowRightOnRectangle,
            heroUser
        })
    ],
    templateUrl: './sidebar.component.html',
    styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
    private authService = inject(AuthService);
    private router = inject(Router);

    navItems: NavItem[] = [
        { label: 'Tableau de bord', route: '/dashboard', icon: 'heroChartPie' },
        { label: 'Gérer les abonnements', route: '/subscriptions', icon: 'heroCreditCard' },
        { label: 'Historique des paiements', route: '/history', icon: 'heroClock' },
        { label: 'Paramètres du compte', route: '/settings', icon: 'heroCog' }
    ];

    currentUser = computed(() => this.authService.currentUser());

    logout(): void {
        this.authService.logout();
        this.router.navigate(['/auth/login']);
    }
}
