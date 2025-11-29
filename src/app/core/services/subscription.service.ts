import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Subscription, CreateSubscriptionDto, UpdateSubscriptionDto } from '../models';

@Injectable({
    providedIn: 'root'
})
export class SubscriptionService {
    private readonly API_URL = 'http://localhost:3000/subscriptions';

    constructor(private http: HttpClient) { }

    getAll(): Observable<Subscription[]> {
        return this.http.get<Subscription[]>(this.API_URL);
    }

    getById(id: string): Observable<Subscription> {
        return this.http.get<Subscription>(`${this.API_URL}/${id}`);
    }

    create(dto: CreateSubscriptionDto): Observable<Subscription> {
        return this.http.post<Subscription>(this.API_URL, dto);
    }

    update(id: string, dto: UpdateSubscriptionDto): Observable<Subscription> {
        return this.http.patch<Subscription>(`${this.API_URL}/${id}`, dto);
    }

    delete(id: string): Observable<void> {
        return this.http.delete<void>(`${this.API_URL}/${id}`);
    }

    getUpcoming(): Observable<Subscription[]> {
        return this.http.get<Subscription[]>(`${this.API_URL}/upcoming`);
    }

    markAsPaid(id: string): Observable<Subscription> {
        return this.http.patch<Subscription>(`${this.API_URL}/${id}/pay`, {});
    }
}
