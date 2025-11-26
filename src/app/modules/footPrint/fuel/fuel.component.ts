import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastService } from '../../../core/services/toast-service/toast.service';
import { Router } from '@angular/router';
import { AppStateService } from '../../../core/services/state-services/state.service';
import { SpendingDto } from '../../../core/service-models/dto/spendingDto';
import { InputTypeEnum } from '../../../core/enums/module-enums/inputTypeEnum';
import { LogoTypeEnum } from '../../../core/enums/module-enums/logoTypeEnum';

@Component({
  selector: 'app-fuel',
  templateUrl: './fuel.component.html',
  styleUrls: ['./fuel.component.scss'],
  standalone: false
})
export class FuelComponent implements OnInit {
  companyInputType = InputTypeEnum.Input;
  companyLogo: LogoTypeEnum = LogoTypeEnum.CO2Notr;
  fuelForm!: FormGroup;
  constructor(
    private fb: FormBuilder,
    private toast: ToastService,
    private router: Router,
    private state: AppStateService
  ) { }
  ngOnInit(): void {
    this.fuelForm = this.fb.group({
      gasPriceTl: [0, Validators.required],
      gasM3: [0, Validators.required],
      waterPriceTl: [0, Validators.required],
      waterM3: [0, Validators.required],
      electricityPriceTl: [0, Validators.required],
      electricityKwh: [0, Validators.required]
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

  updateGasM3() {
    const price = this.fuelForm.value.gasPriceTl || 0;
    this.fuelForm.patchValue({ gasM3: +(price / 10.15).toFixed(2) });
  }

  updateGasPrice() {
    const m3 = this.fuelForm.value.gasM3 || 0;
    this.fuelForm.patchValue({ gasPriceTl: +(m3 * 10.15).toFixed(2) });
  }

  updateWaterM3() {
    const price = this.fuelForm.value.waterPriceTl || 0;
    this.fuelForm.patchValue({ waterM3: +(price / 37).toFixed(2) });
  }

  updateWaterPrice() {
    const m3 = this.fuelForm.value.waterM3 || 0;
    this.fuelForm.patchValue({ waterPriceTl: +(m3 * 37).toFixed(2) });
  }

  updateElectricityKwh() {
    const price = this.fuelForm.value.electricityPriceTl || 0;
    this.fuelForm.patchValue({ electricityKwh: +(price / 2.59).toFixed(2) });
  }

  updateElectricityPrice() {
    const kwh = this.fuelForm.value.electricityKwh || 0;
    this.fuelForm.patchValue({ electricityPriceTl: +(kwh * 2.59).toFixed(2) });
  }

  goBack() {
    window.history.back();
  }

  isInvalid(controlName: string) {
    const c = this.fuelForm.get(controlName);
    return c?.invalid && (c.dirty || c.touched);
  }

  onSubmit() {
    if (this.fuelForm.invalid) {
      this.toast.error("Lütfen gerekli bilgiyi girin!");
      this.fuelForm.markAllAsTouched();
      return;
    }
    const dto: SpendingDto = {
      userID: this.state.getUserID(),
      monthlyGasPriceTl: this.fuelForm.value.gasPriceTl,
      monthlyGasM3: this.fuelForm.value.gasM3,
      monthlyGatherPriceTl: this.fuelForm.value.waterPriceTl,
      monthlyWatherM3: this.fuelForm.value.waterM3,
      monthlyElectricityPriceTl: this.fuelForm.value.electricityPriceTl,
      monthlyElectricityKwh: this.fuelForm.value.electricityKwh
    };
    console.log("Fuel Data:", dto);
    this.toast.success("Bilgiler kaydedildi!");
    this.router.navigate(['/footPrint/airCondition']);
  }
}
