import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastService } from '../../../core/services/toast-service/toast.service';
import { Router } from '@angular/router';
import { TimelineService } from '../../../core/services/state-services/timeLine.service';
import { SpendingDto } from '../../../core/service-models/dto/spendingDto';
import { LogoTypeEnum } from '../../../core/enums/module-enums/logoTypeEnum';
import { InputTypeEnum } from '../../../core/enums/module-enums/inputTypeEnum';

@Component({
  selector: 'app-waste',
  templateUrl: './waste.component.html',
  styleUrls: ['./waste.component.scss'],
  standalone: false
})
export class WasteComponent implements OnInit {
  wasteForm!: FormGroup;
  companyInputType = InputTypeEnum.Input;
  companyLogo: LogoTypeEnum = LogoTypeEnum.CO2Notr;

  constructor(
    private fb: FormBuilder,
    private toastService: ToastService,
    private router: Router,
    private timelineService: TimelineService
  ) { }

  ngOnInit(): void {
    this.wasteForm = this.fb.group({
      weeklyWasteWaterM3: [null, Validators.required],
      weeklyGarbageKg: [4.4, Validators.required],
      daysPerMonthCarWash: [0, Validators.required]
    });
    this.companyInputType = Number(localStorage.getItem('inputType')) || InputTypeEnum.Input;
    this.companyLogo = Number(localStorage.getItem('logoType')) || LogoTypeEnum.CO2Notr;
  }

  getCompanyLogoUrl(): string {
    switch (this.companyLogo) {
      case LogoTypeEnum.Akbank:
        return 'assets/images/akbank.png';
      case LogoTypeEnum.Borusan:
        return 'assets/images/borusan.png';
      case LogoTypeEnum.CO2Notr:
      default:
        return 'assets/images/co2notr_back.png';
    }
  }

  isInvalid(controlName: string) {
    const c = this.wasteForm.get(controlName);
    return c?.invalid && (c.dirty || c.touched);
  }

  onSubmit(): void {
    if (this.wasteForm.invalid) {
      this.wasteForm.markAllAsTouched();
      this.toastService.error('Lütfen tüm alanları doldurun!');
      return;
    }

    const spendingData: SpendingDto = {
      weeklyWasteWaterM3: this.wasteForm.value.weeklyWasteWaterM3,
      weeklyGarbageKg: this.wasteForm.value.weeklyGarbageKg,
      daysPerMonthCarWash: this.wasteForm.value.daysPerMonthCarWash
    };

    console.log('Waste Form Data:', spendingData);
    this.toastService.success('Bilgiler kaydedildi! Sonraki aşamaya yönlendiriliyorsunuz.');
    this.router.navigate(['/footPrint/spendingTwo']);
    this.timelineService.setStep(3);
  }

  goBack(): void {
    window.history.back();
  }
}
