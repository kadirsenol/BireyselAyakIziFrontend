import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastService } from '../../../core/services/toast-service/toast.service';
import { Router } from '@angular/router';
import { InputTypeEnum } from '../../../core/enums/module-enums/inputTypeEnum';
import { LogoTypeEnum } from '../../../core/enums/module-enums/logoTypeEnum';

@Component({
  selector: 'app-recycling',
  templateUrl: './recycling.component.html',
  styleUrls: ['./recycling.component.scss'],
  standalone: false
})
export class RecyclingComponent implements OnInit {
  recyclingForm!: FormGroup;
  recyclingOptions = [
    { label: 'Evet', value: true, img: 'recyclingYes.png' },
    { label: 'Hayır', value: false, img: 'recyclingNo.png' }
  ];
  compostOptions = [
    { label: 'Evet', value: true, img: 'recyclingYes.png' },
    { label: 'Hayır', value: false, img: 'recyclingNo.png' }
  ];
  selectedRecycling!: boolean | null;
  selectedCompost!: boolean | null;
  companyInputType = InputTypeEnum.Input;
  companyLogo: LogoTypeEnum = LogoTypeEnum.CO2Notr;
  constructor(private fb: FormBuilder, private toastService: ToastService, private router: Router) { }

  ngOnInit(): void {
    this.recyclingForm = this.fb.group({
      recycling: [null, Validators.required],
      compost: ['']
    });
    this.recyclingForm.get('recycling')?.valueChanges.subscribe(val => {
      if (val === true) {
        this.recyclingForm.get('compost')?.setValidators([Validators.required]);
      } else {
        this.recyclingForm.get('compost')?.clearValidators();
        this.recyclingForm.get('compost')?.setValue('');
        this.selectedCompost = null;
      }
      this.recyclingForm.get('compost')?.updateValueAndValidity();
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
  selectRecycling(option: { value: boolean }) {
    this.selectedRecycling = option.value;
    this.recyclingForm.patchValue({ recycling: option.value });
  }

  selectCompost(option: { value: boolean }) {
    this.selectedCompost = option.value;
    this.recyclingForm.patchValue({ compost: option.value });
  }

  onSubmit(): void {
    if (this.recyclingForm.invalid) {
      this.toastService.error('Lütfen bir seçim yapın!');
      return;
    }
    console.log('Recycling Form:', this.recyclingForm.value);
    this.toastService.success('Bilgiler kaydedildi! Sonraki aşamaya yönlendiriliyorsunuz.');
    this.router.navigate(['/footPrint/forester'])
  }
  goBack(): void {
    window.history.back();
  }
}
