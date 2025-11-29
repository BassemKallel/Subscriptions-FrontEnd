import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';


@Component({
    selector: 'app-register',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './register.component.html',
    styleUrl: './register.component.css'
})
export class RegisterComponent {
    registerForm: FormGroup;
    isLoading = signal(false);
    errorMessage = signal<string | null>(null);
    showPassword = signal(false);
    showConfirmPassword = signal(false);

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router
    ) {
        this.registerForm = this.fb.group({
            username: ['', [Validators.required, Validators.minLength(3)]],
            email: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required, Validators.minLength(6)]],
            confirmPassword: ['', [Validators.required]],
            acceptTerms: [false, [Validators.requiredTrue]]
        }, { validators: this.passwordMatchValidator });
    }

    passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
        const password = control.get('password');
        const confirmPassword = control.get('confirmPassword');

        if (!password || !confirmPassword) {
            return null;
        }

        return password.value === confirmPassword.value ? null : { passwordMismatch: true };
    }

    togglePasswordVisibility(): void {
        this.showPassword.set(!this.showPassword());
    }

    toggleConfirmPasswordVisibility(): void {
        this.showConfirmPassword.set(!this.showConfirmPassword());
    }

    onSubmit(): void {
        if (this.registerForm.valid) {
            this.isLoading.set(true);
            this.errorMessage.set(null);

            const { username, email, password } = this.registerForm.value;

            this.authService.register({ username, email, password }).subscribe({
                next: () => {
                    this.isLoading.set(false);
                    this.router.navigate(['/dashboard']);
                },
                error: (error) => {
                    this.isLoading.set(false);
                    this.errorMessage.set(
                        error.error?.message || 'Registration failed. Please try again.'
                    );
                }
            });
        } else {
            // Mark all fields as touched to show validation errors
            Object.keys(this.registerForm.controls).forEach(key => {
                this.registerForm.get(key)?.markAsTouched();
            });
        }
    }

    get username() {
        return this.registerForm.get('username');
    }

    get email() {
        return this.registerForm.get('email');
    }

    get password() {
        return this.registerForm.get('password');
    }

    get confirmPassword() {
        return this.registerForm.get('confirmPassword');
    }

    get acceptTerms() {
        return this.registerForm.get('acceptTerms');
    }
}

