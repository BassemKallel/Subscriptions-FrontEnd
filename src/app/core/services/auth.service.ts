import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { AuthResponse, LoginDto, RegisterDto, User } from '../models';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private readonly API_URL = 'http://localhost:3000/auth';
    private readonly TOKEN_KEY = 'access_token';
    private readonly USER_ID_KEY = 'userId';
    private readonly USERNAME_KEY = 'username';

    // Reactive state using signals
    isAuthenticated = signal<boolean>(this.hasToken());
    currentUser = signal<User | null>(this.getUserFromStorage());

    constructor(private http: HttpClient) { }

    login(loginDto: LoginDto): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.API_URL}/login`, loginDto).pipe(
            tap(response => {
                this.storeAuthData(response);
                this.isAuthenticated.set(true);
                this.currentUser.set({
                    userId: response.userId,
                    username: response.username,
                    email: loginDto.email
                });
            })
        );
    }

    register(registerDto: RegisterDto): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.API_URL}/register`, registerDto).pipe(
            tap(response => {
                this.storeAuthData(response);
                this.isAuthenticated.set(true);
                this.currentUser.set({
                    userId: response.userId,
                    username: response.username,
                    email: registerDto.email
                });
            })
        );
    }

    logout(): void {
        localStorage.removeItem(this.TOKEN_KEY);
        localStorage.removeItem(this.USER_ID_KEY);
        localStorage.removeItem(this.USERNAME_KEY);
        this.isAuthenticated.set(false);
        this.currentUser.set(null);
    }

    getToken(): string | null {
        return localStorage.getItem(this.TOKEN_KEY);
    }

    getUserId(): string | null {
        return localStorage.getItem(this.USER_ID_KEY);
    }

    getUsername(): string | null {
        return localStorage.getItem(this.USERNAME_KEY);
    }

    private hasToken(): boolean {
        return !!this.getToken();
    }

    private storeAuthData(response: AuthResponse): void {
        localStorage.setItem(this.TOKEN_KEY, response.access_token);
        localStorage.setItem(this.USER_ID_KEY, response.userId);
        localStorage.setItem(this.USERNAME_KEY, response.username);
    }

    private getUserFromStorage(): User | null {
        const userId = this.getUserId();
        const username = this.getUsername();

        if (userId && username) {
            return {
                userId,
                username,
                email: '' // Email not stored in localStorage
            };
        }

        return null;
    }
}
