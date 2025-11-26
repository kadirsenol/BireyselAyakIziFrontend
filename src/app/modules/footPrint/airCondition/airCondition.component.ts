import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastService } from '../../../core/services/toast-service/toast.service';
import { Router } from '@angular/router';
import { AirConditionerHeatUnitTypeEnum } from '../../../core/enums/module-enums/airConditionerHeatUnitTypeEnum';
import { InputTypeEnum } from '../../../core/enums/module-enums/inputTypeEnum';
import { LogoTypeEnum } from '../../../core/enums/module-enums/logoTypeEnum';

@Component({
  selector: 'app-airCondition',
  templateUrl: './airCondition.component.html',
  styleUrls: ['./airCondition.component.scss'],
  standalone: false
})
export class AirConditionComponent implements OnInit {
  acForm!: FormGroup;
  companyInputType = InputTypeEnum.Input;
  companyLogo: LogoTypeEnum = LogoTypeEnum.CO2Notr;
  acOptions = [
    { label: 'Evet', value: true, img: 'acYes.png' },
    { label: 'Hayır', value: false, img: 'acNo.png' }
  ];
  heatUnits = [
    { label: 'BTU', value: AirConditionerHeatUnitTypeEnum.BTU0_9 },
    { label: '9-12 BTU', value: AirConditionerHeatUnitTypeEnum.BTU9_12 },
    { label: '12-15 BTU', value: AirConditionerHeatUnitTypeEnum.BTU12_15 },
    { label: '15+ BTU', value: AirConditionerHeatUnitTypeEnum.OverBTU15 }
  ];
  selectedOption!: boolean | null;
  constructor(private fb: FormBuilder, private toast: ToastService, private router: Router) { }
  ngOnInit() {
    this.acForm = this.fb.group({
      hasAC: [null, Validators.required],
      heatUnit: [''],
      daysPerYear: ['']
    });
    this.acForm.get('hasAC')?.valueChanges.subscribe(val => {
      if (val === true) {
        this.acForm.get('daysPerYear')?.setValidators([Validators.required]);
      } else {
        this.acForm.get('heatUnit')?.clearValidators();
        this.acForm.get('daysPerYear')?.clearValidators();
        this.acForm.patchValue({ heatUnit: '', daysPerYear: '' });
      }
      this.acForm.get('heatUnit')?.updateValueAndValidity();
      this.acForm.get('daysPerYear')?.updateValueAndValidity();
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
  selectOption(option: { value: boolean }) {
    this.selectedOption = option.value;
    this.acForm.patchValue({ hasAC: option.value });
  }
  isInvalid(controlName: string) {
    const c = this.acForm.get(controlName);
    return c?.invalid && (c.dirty || c.touched);
  }
  onSubmit(): void {
    if (this.acForm.get('hasAC')?.invalid) {
      this.toast.error('Lütfen bir seçenek seçiniz!');
      return;
    }
    if (this.acForm.invalid) {
      this.acForm.markAllAsTouched();
      this.toast.error('Lütfen zorunlu alanları dolduru!');
      return;
    }
    console.log('Air Conditioner Form:', this.acForm.value);
    this.toast.success('Bilgiler kaydedildi!');
    this.router.navigate(['/footPrint/waste']);
  }
  goBack(): void {
    window.history.back();
  }
}
