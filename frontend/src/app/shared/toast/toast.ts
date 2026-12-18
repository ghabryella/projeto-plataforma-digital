import {Component, EventEmitter, Input, Output} from '@angular/core';

export type ToastType = 'success' | 'warning' | 'error';

@Component({
  selector: 'app-toast',
  templateUrl: './toast.html',
  styleUrl: './toast.css',
})
export class Toast {
  @Input() message = '';
  @Input() type: ToastType = 'error';
  @Output() dismissed = new EventEmitter<void>();

  get icon(): string {
    if (this.type === 'success') {
      return '✓';
    }

    if (this.type === 'warning') {
      return '!';
    }

    return '×';
  }
}
