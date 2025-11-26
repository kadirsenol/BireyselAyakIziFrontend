import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastService } from '../../../core/services/toast-service/toast.service';
import { Router } from '@angular/router';
import { SpendingDto } from '../../../core/service-models/dto/spendingDto';
import { InputTypeEnum } from '../../../core/enums/module-enums/inputTypeEnum';
import { LogoTypeEnum } from '../../../core/enums/module-enums/logoTypeEnum';

@Component({
  selector: 'app-spendingTwo',
  templateUrl: './spendingTwo.component.html',
  styleUrls: ['./spendingTwo.component.scss'],
  standalone: false
})
export class SpendingTwoComponent implements OnInit {
  spendingForm!: FormGroup;
  companyInputType = InputTypeEnum.Input;
  companyLogo: LogoTypeEnum = LogoTypeEnum.CO2Notr;

  constructor(private fb: FormBuilder, private toastService: ToastService, private router: Router) { }

  ngOnInit(): void {
    this.spendingForm = this.fb.group({
      monthlyClothes: [0, Validators.required],
      monthlyCosmetic: [0, Validators.required],
      monthlyPersonalCare: [0, Validators.required],
      monthlyElectronics: [0, Validators.required],
      monthlyBrand: [0, Validators.required]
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
      monthlyOutfitPriceTl: this.spendingForm.value.monthlyClothes,
      monthlyCosmeticPriceTl: this.spendingForm.value.monthlyCosmetic,
      monthlyPersonalCarePriceTl: this.spendingForm.value.monthlyPersonalCare,
      monthlyElectronicPriceTl: this.spendingForm.value.monthlyElectronics,
      monthlyBrandPriceTl: this.spendingForm.value.monthlyBrand
    };

    console.log('Aylık Malzeme Form Verileri:', spendingData);
    this.toastService.success('Bilgiler kaydedildi! Sonraki aşamaya yönlendiriliyorsunuz.');
    this.router.navigate(['/footPrint/spendingThree']);
  }

  goBack(): void {
    window.history.back();
  }
}
