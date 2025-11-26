import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AgeTypeEnum } from '../../../core/enums/module-enums/ageTypeEnum';
import { ToastService } from '../../../core/services/toast-service/toast.service';
import { Router } from '@angular/router';
import { InputTypeEnum } from '../../../core/enums/module-enums/inputTypeEnum';
import { LogoTypeEnum } from '../../../core/enums/module-enums/logoTypeEnum';

@Component({
  selector: 'app-age',
  templateUrl: './age.component.html',
  styleUrls: ['./age.component.scss'],
  standalone: false
})
export class AgeComponent implements OnInit {
  ageForm!: FormGroup;
  companyInputType = InputTypeEnum.Input;
  companyLogo: LogoTypeEnum = LogoTypeEnum.CO2Notr;

  ageOptions = [
    { label: '18-29', value: AgeTypeEnum.EighteenToTwentyNine, img: 'age.png' },
    { label: '30-45', value: AgeTypeEnum.ThirtyToFortyFive, img: 'age.png' },
    { label: '45+', value: AgeTypeEnum.FortyFiveAndAbove, img: 'age.png' }
  ];
  selectedAge!: AgeTypeEnum | null;
  constructor(private fb: FormBuilder, private toastService: ToastService, private router: Router) { }
  ngOnInit(): void {
    this.ageForm = this.fb.group({
      ageGroupID: [null, Validators.required]
    });
    this.companyInputType = Number(localStorage.getItem('inputType')) || InputTypeEnum.Input;
    this.companyLogo = Number(localStorage.getItem('logoType')) || LogoTypeEnum.CO2Notr;
  }

  selectAge(option: { value: AgeTypeEnum }) {
    this.selectedAge = option.value;
    this.ageForm.patchValue({ ageGroupID: option.value });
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

  onSubmit(): void {
    if (this.ageForm.invalid) {
      this.ageForm.markAllAsTouched();
      this.toastService.error('Lütfen yaş grubunu seçin!');
      return;
    }

    const formValues = this.ageForm.value;
    console.log('Seçilen Yaş Grubu:', formValues.ageGroupID);
    this.toastService.success('Yaş bilginiz kaydedildi! Sonraki aşamaya yönlendiriliyorsunuz.');
    this.router.navigate(['/footPrint/education'])
  }

  goBack(): void {
    window.history.back();
  }
}
