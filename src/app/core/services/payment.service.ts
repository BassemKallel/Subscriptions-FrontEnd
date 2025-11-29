import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Payment } from '../models';

@Injectable({
    providedIn: 'root'
})
export class PaymentService {
    private readonly API_URL = 'http://localhost:3000/subscriptions/payments';

    constructor(private http: HttpClient) { }

    getAllPayments(): Observable<Payment[]> {
        return this.http.get<Payment[]>(this.API_URL);
    }

    getPaymentById(id: string): Observable<Payment> {
        return this.http.get<Payment>(`${this.API_URL}/${id}`);
    }
}
