import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';


@Component({
    selector: 'app-settings',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './settings.component.html',
    styleUrl: './settings.component.css'
})
export class SettingsComponent {
    currentUser = computed(() => this.authService.currentUser());

    profileForm: FormGroup;
    passwordForm: FormGroup;

    notificationSettings = signal({
        renewalReminders: true,
        newFeatures: true,
        promotions: false
    });

    isSavingProfile = signal(false);
    isSavingPassword = signal(false);
    isSavingPreferences = signal(false);

    successMessage = signal<string | null>(null);
    errorMessage = signal<string | null>(null);

    constructor(
        private fb: FormBuilder,
        private authService: AuthService
    ) {
        const user = this.currentUser();

        this.profileForm = this.fb.group({
            username: [user?.username || '', [Validators.required]],
            email: [user?.email || '', [Validators.required, Validators.email]]
        });

        this.passwordForm = this.fb.group({
            currentPassword: ['', [Validators.required]],
            newPassword: ['', [Validators.required, Validators.minLength(6)]]
        });
    }

    onSaveProfile(): void {
        if (this.profileForm.valid) {
            this.isSavingProfile.set(true);
            this.successMessage.set(null);
            this.errorMessage.set(null);

            // Simulate API call
            setTimeout(() => {
                this.isSavingProfile.set(false);
                this.successMessage.set('Profil mis à jour avec succès');

                // Clear success message after 3 seconds
                setTimeout(() => this.successMessage.set(null), 3000);
            }, 1000);
        }
    }

    onSavePassword(): void {
        if (this.passwordForm.valid) {
            this.isSavingPassword.set(true);
            this.successMessage.set(null);
            this.errorMessage.set(null);

            // Simulate API call
            setTimeout(() => {
                this.isSavingPassword.set(false);
                this.successMessage.set('Mot de passe modifié avec succès');
                this.passwordForm.reset();

                // Clear success message after 3 seconds
                setTimeout(() => this.successMessage.set(null), 3000);
            }, 1000);
        }
    }

    onSavePreferences(): void {
        this.isSavingPreferences.set(true);
        this.successMessage.set(null);

        // Simulate API call
        setTimeout(() => {
            this.isSavingPreferences.set(false);
            this.successMessage.set('Préférences enregistrées avec succès');

            // Clear success message after 3 seconds
            setTimeout(() => this.successMessage.set(null), 3000);
        }, 1000);
    }

    toggleNotification(key: 'renewalReminders' | 'newFeatures' | 'promotions'): void {
        const current = this.notificationSettings();
        this.notificationSettings.set({
            ...current,
            [key]: !current[key]
        });
    }

    onDeleteAccount(): void {
        if (confirm('Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.')) {
            // Implement account deletion
            alert('Fonctionnalité de suppression de compte à implémenter');
        }
    }
}

