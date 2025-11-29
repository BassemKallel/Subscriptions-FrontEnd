export interface User {
    userId: string;
    email: string;
    username: string;
}

export interface AuthResponse {
    access_token: string;
    userId: string;
    username: string;
}

export interface LoginDto {
    email: string;
    password: string;
}

export interface RegisterDto {
    username: string;
    email: string;
    password: string;
}
