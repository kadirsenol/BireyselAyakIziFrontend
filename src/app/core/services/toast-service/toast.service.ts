import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ToastMessage } from '../../service-models/toast/toast-message';

@Injectable({ providedIn: 'root' })
export class ToastService {
  private toasts$ = new BehaviorSubject<ToastMessage[]>([]);
  private counter = 0;

  getToasts() {
    return this.toasts$.asObservable();
  }

  private addToast(toast: ToastMessage) {
    toast.id = ++this.counter;
    toast.duration = toast.duration || 5000;
    toast.progress = 100;
    toast.paused = false;
    toast.remaining = toast.duration;

    const current = this.toasts$.value;
    this.toasts$.next([...current, toast]);

    const intervalTime = 50;

    const timer = setInterval(() => {
      if (!toast.paused) {
        toast.remaining! -= intervalTime;
        toast.progress = Math.max((toast.remaining! / toast.duration!) * 100, 0);
        this.toasts$.next([...this.toasts$.value]);

        if (toast.remaining! <= 0) {
          clearInterval(timer);
          this.removeToast(toast.id);
        }
      }
    }, intervalTime);
  }

  removeToast(id: number) {
    this.toasts$.next(this.toasts$.value.filter(t => t.id !== id));
  }

  success(message: string, duration?: number) { this.addToast({ id: 0, type: 'success', message, duration }); }
  error(message: string, duration?: number) { this.addToast({ id: 0, type: 'error', message, duration }); }
  info(message: string, duration?: number) { this.addToast({ id: 0, type: 'info', message, duration }); }
  warning(message: string, duration?: number) { this.addToast({ id: 0, type: 'warning', message, duration }); }
}
