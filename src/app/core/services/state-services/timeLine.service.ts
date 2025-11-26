import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TimelineService {
  // Aktif step index (0 = Giriş, 1 = Ulaşım, ...)
  private currentStepSubject = new BehaviorSubject<number>(-1);
  currentStep$ = this.currentStepSubject.asObservable();

  // Step değiştir
  setStep(stepIndex: number) {
    this.currentStepSubject.next(stepIndex);
  }

  getStep(): number {
    return this.currentStepSubject.value;
  }
}
