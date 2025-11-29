import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { heroExclamationTriangle, heroInformationCircle } from '@ng-icons/heroicons/outline';

@Component({
    selector: 'app-confirmation-modal',
    standalone: true,
    imports: [CommonModule, NgIconComponent],
    viewProviders: [provideIcons({ heroExclamationTriangle, heroInformationCircle })],
    template: `
        @if (isOpen) {
        <div class="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <!-- Backdrop -->
            <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" (click)="onCancel()"></div>

            <div class="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                <div class="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
                    <div class="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                        <div class="sm:flex sm:items-start">
                            <div class="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full sm:mx-0 sm:h-10 sm:w-10"
                                [ngClass]="type === 'danger' ? 'bg-red-100' : 'bg-blue-100'">
                                <ng-icon [name]="type === 'danger' ? 'heroExclamationTriangle' : 'heroInformationCircle'" 
                                    class="h-6 w-6" 
                                    [ngClass]="type === 'danger' ? 'text-red-600' : 'text-blue-600'"
                                    size="24">
                                </ng-icon>
                            </div>
                            <div class="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
                                <h3 class="text-base font-semibold leading-6 text-gray-900" id="modal-title">{{ title }}</h3>
                                <div class="mt-2">
                                    <p class="text-sm text-gray-500">{{ message }}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                        <button type="button" 
                            class="inline-flex w-full justify-center rounded-md px-3 py-2 text-sm font-semibold text-white shadow-sm sm:ml-3 sm:w-auto"
                            [ngClass]="type === 'danger' ? 'bg-red-600 hover:bg-red-500' : 'bg-primary-600 hover:bg-primary-500'"
                            (click)="onConfirm()">
                            {{ confirmText }}
                        </button>
                        <button type="button" 
                            class="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
                            (click)="onCancel()">
                            {{ cancelText }}
                        </button>
                    </div>
                </div>
            </div>
        </div>
        }
    `
})
export class ConfirmationModalComponent {
    @Input() isOpen = false;
    @Input() title = '';
    @Input() message = '';
    @Input() confirmText = 'Confirmer';
    @Input() cancelText = 'Annuler';
    @Input() type: 'danger' | 'primary' = 'primary';

    @Output() confirm = new EventEmitter<void>();
    @Output() cancel = new EventEmitter<void>();

    onConfirm(): void {
        this.confirm.emit();
    }

    onCancel(): void {
        this.cancel.emit();
    }
}
