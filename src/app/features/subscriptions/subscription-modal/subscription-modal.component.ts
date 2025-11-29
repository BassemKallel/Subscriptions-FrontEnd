import { Component, EventEmitter, Input, OnInit, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Subscription, CreateSubscriptionDto, UpdateSubscriptionDto } from '../../../core/models';


@Component({
    selector: 'app-subscription-modal',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './subscription-modal.component.html',
    styleUrl: './subscription-modal.component.css'
})
export class SubscriptionModalComponent implements OnInit {
    @Input() subscription: Subscription | null = null;
    @Input() isOpen = false;
    @Output() close = new EventEmitter<void>();
    @Output() save = new EventEmitter<CreateSubscriptionDto | { id: string; data: UpdateSubscriptionDto }>();

    subscriptionForm!: FormGroup;
    isSubmitting = signal(false);

    categories = [
        'Entertainment',
        'Work',
        'Utilities',
        'Health',
        'Education',
        'Other'
    ];

    constructor(private fb: FormBuilder) { }

    ngOnInit(): void {
        this.initForm();
    }

    initForm(): void {
        this.subscriptionForm = this.fb.group({
            name: [this.subscription?.name || '', [Validators.required]],
            price: [this.subscription?.price || '', [Validators.required, Validators.min(0.01)]],
            cycle: [this.subscription?.cycle || 'monthly', [Validators.required]],
            category: [this.subscription?.category || 'Entertainment', [Validators.required]],
            startDate: [
                this.subscription?.startDate
                    ? new Date(this.subscription.startDate).toISOString().split('T')[0]
                    : new Date().toISOString().split('T')[0],
                [Validators.required]
            ]
        });
    }

    onSubmit(): void {
        if (this.subscriptionForm.valid) {
            this.isSubmitting.set(true);

            const formValue = this.subscriptionForm.value;

            if (this.subscription) {
                // Update existing subscription
                const updateData: UpdateSubscriptionDto = {
                    name: formValue.name,
                    price: parseFloat(formValue.price),
                    cycle: formValue.cycle,
                    category: formValue.category
                };
                this.save.emit({ id: this.subscription.id, data: updateData });
            } else {
                // Create new subscription
                const createData: CreateSubscriptionDto = {
                    name: formValue.name,
                    price: parseFloat(formValue.price),
                    cycle: formValue.cycle,
                    category: formValue.category,
                    startDate: new Date(formValue.startDate).toISOString()
                };
                this.save.emit(createData);
            }

            this.isSubmitting.set(false);
        } else {
            // Mark all fields as touched to show validation errors
            Object.keys(this.subscriptionForm.controls).forEach(key => {
                this.subscriptionForm.get(key)?.markAsTouched();
            });
        }
    }

    onClose(): void {
        this.close.emit();
    }

    get name() {
        return this.subscriptionForm.get('name');
    }

    get price() {
        return this.subscriptionForm.get('price');
    }

    get cycle() {
        return this.subscriptionForm.get('cycle');
    }

    get category() {
        return this.subscriptionForm.get('category');
    }

    get startDate() {
        return this.subscriptionForm.get('startDate');
    }
}

