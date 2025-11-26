import { Component, OnInit } from '@angular/core';
import { trigger, style, transition, animate, keyframes } from '@angular/animations';
import { ToastMessage } from '../../../core/service-models/toast/toast-message';
import { ToastService } from '../../../core/services/toast-service/toast.service';

@Component({
  selector: 'app-toast',
  standalone: false,
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.scss',
  animations: [
    trigger('fadeAnimation', [
      transition(':enter', [
        animate('1000ms cubic-bezier(0.68, 0.55, 0.27, 1.55)', keyframes([
          style({ opacity: 1, transform: 'translateX(100%)', offset: 0 }),    // Hemen görünür
          style({ opacity: 1, transform: 'translateX(-10px)', offset: 0.7 }), // Hafif sola
          style({ opacity: 1, transform: 'translateX(5px)', offset: 0.85 }),  // Hafif sağa
          style({ opacity: 1, transform: 'translateX(0)', offset: 1 })        // Orijinal konum
        ]))
      ]),
      transition(':leave', [
        animate('500ms ease-in', keyframes([
          style({ opacity: 1, transform: 'translateX(0)', offset: 0 }),
          style({ opacity: 1, transform: 'translateX(-5px)', offset: 0.2 }),
          style({ opacity: 1, transform: 'translateX(10px)', offset: 0.5 }),
          style({ opacity: 0, transform: 'translateX(100%)', offset: 1 })  // Sağdan kaybolur
        ]))
      ])
    ])
  ]

})
export class ToastComponent implements OnInit {
  toasts: ToastMessage[] = [];

  constructor(private toastService: ToastService) { }

  ngOnInit() {
    this.toastService.getToasts().subscribe(t => this.toasts = t);
  }

  pauseToast(toast: ToastMessage) { toast.paused = true; }
  resumeToast(toast: ToastMessage) { toast.paused = false; }
  removeToast(toast: ToastMessage) { this.toastService.removeToast(toast.id); }
}
