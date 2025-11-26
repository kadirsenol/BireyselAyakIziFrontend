import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastService } from '../../../core/services/toast-service/toast.service';
import { Router } from '@angular/router';
import { TimelineService } from '../../../core/services/state-services/timeLine.service';
import { InputTypeEnum } from '../../../core/enums/module-enums/inputTypeEnum';
import { LogoTypeEnum } from '../../../core/enums/module-enums/logoTypeEnum';

@Component({
  selector: 'app-forester',
  templateUrl: './forester.component.html',
  styleUrls: ['./forester.component.scss'],
  standalone: false
})
export class ForesterComponent implements OnInit {
  foresterForm!: FormGroup;
  foresterOptions = [
    { label: 'Evet', value: true, img: 'foresterYes.png' },
    { label: 'Hayır', value: false, img: 'foresterNo.png' }
  ];
  selectedOption!: boolean | null;
  companyInputType = InputTypeEnum.Input;
  companyLogo: LogoTypeEnum = LogoTypeEnum.CO2Notr;
  constructor(private fb: FormBuilder, private toastService: ToastService, private router: Router, private timelineService: TimelineService) { }

  ngOnInit(): void {
    this.foresterForm = this.fb.group({
      plantedTree: [null, Validators.required],
      treeCount: ['']
    });

    this.foresterForm.get('plantedTree')?.valueChanges.subscribe(val => {
      if (val === true) {
        this.foresterForm.get('treeCount')?.setValidators([Validators.required]);
      } else {
        this.foresterForm.get('treeCount')?.clearValidators();
        this.foresterForm.get('treeCount')?.setValue('');
      }
      this.foresterForm.get('treeCount')?.updateValueAndValidity();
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
    this.foresterForm.patchValue({ plantedTree: option.value });
  }

  isInvalid(controlName: string) {
    const c = this.foresterForm.get(controlName);
    return c?.invalid && (c.dirty || c.touched);
  }

  onSubmit(): void {
    if (this.foresterForm.get('plantedTree')?.invalid) {
      this.toastService.error('Lütfen bir seçenek seçiniz!');
      return;
    }
    if (this.foresterForm.invalid) {
      this.foresterForm.markAllAsTouched();
      this.toastService.error('Lütfen tüm zorunlu alanları doldurun!');
      return;
    }

    console.log('Forester Form:', this.foresterForm.value);
    this.toastService.success('Bilgiler kaydedildi! Sonraki aşamaya yönlendiriliyorsunuz.');
    this.router.navigate(['/footPrint/travel']);
    this.timelineService.setStep(1);
  }

  goBack(): void {
    window.history.back();
  }
}
