import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastService } from '../../../core/services/toast-service/toast.service';
import { Router } from '@angular/router';
import { DaysPerWeekEatingOutTypeEnum } from '../../../core/enums/module-enums/daysPerWeekEatingOutTypeEnum';
import { TimelineService } from '../../../core/services/state-services/timeLine.service';
import { SpendingDto } from '../../../core/service-models/dto/spendingDto';
import { InputTypeEnum } from '../../../core/enums/module-enums/inputTypeEnum';
import { LogoTypeEnum } from '../../../core/enums/module-enums/logoTypeEnum';

@Component({
  selector: 'app-spendingThree',
  templateUrl: './spendingThree.component.html',
  styleUrls: ['./spendingThree.component.scss'],
  standalone: false
})
export class SpendingThreeComponent implements OnInit {
  spendingForm!: FormGroup;
  companyInputType = InputTypeEnum.Input;
  companyLogo: LogoTypeEnum = LogoTypeEnum.CO2Notr;
  daysPerWeekOptions = [
    { label: 'Haftada 1 kez', value: DaysPerWeekEatingOutTypeEnum.OnePerWeek },
    { label: 'Haftada 2-4 kez', value: DaysPerWeekEatingOutTypeEnum.TwoFourPerWeek },
    { label: 'Haftada 5+ kez', value: DaysPerWeekEatingOutTypeEnum.OverFivePerWeek }
  ];

  constructor(private fb: FormBuilder, private toastService: ToastService, private router: Router, private timelineService: TimelineService) { }

  ngOnInit(): void {
    this.spendingForm = this.fb.group({
      eatingOutFrequency: [null, Validators.required],
      weeklyAnimalFood: [0, [Validators.required, Validators.min(0)]],
      weeklyPlantFood: [0, [Validators.required, Validators.min(0)]]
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
    const c = this.spendingForm.get(controlName);
    return c?.invalid && (c.dirty || c.touched);
  }

  onSubmit(): void {
    if (this.spendingForm.invalid) {
      this.spendingForm.markAllAsTouched();
      this.toastService.error('Lütfen tüm alanları doldurun!');
      return;
    }

    const spendingData: SpendingDto = {
      weeklyAnimalFood: this.spendingForm.value.weeklyAnimalFood,
      weeklyPlantFood: this.spendingForm.value.weeklyPlantFood,
      daysPerWeekEatingOutTypeID: this.spendingForm.value.eatingOutFrequency
    };

    console.log('Aylık Gıda Form Verileri:', spendingData);
    this.toastService.success('Bilgiler kaydedildi! Sonraki aşamaya yönlendiriliyorsunuz.');
    this.router.navigate(['/footPrint/result']);
    this.timelineService.setStep(4);
  }

  goBack(): void {
    window.history.back();
  }
}
