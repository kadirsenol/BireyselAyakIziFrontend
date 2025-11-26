import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InputTypeEnum } from '../../../core/enums/module-enums/inputTypeEnum';
import { LogoTypeEnum } from '../../../core/enums/module-enums/logoTypeEnum';
import { GenderTypeEnum } from '../../../core/enums/module-enums/genderTypeEnum';
import { AppStateService } from '../../../core/services/state-services/state.service';
import { CompanyDto } from '../../../core/service-models/dto/companyDto';
import { UserDto } from '../../../core/service-models/dto/userDto';
import { ToastService } from '../../../core/services/toast-service/toast.service';
import { TimelineService } from '../../../core/services/state-services/timeLine.service';
import { Router } from '@angular/router';
import { CompanyTypeEnum } from '../../../core/enums/contracts-enums/companyTypeEnum';

@Component({
  selector: 'app-entry',
  templateUrl: './entry.component.html',
  styleUrls: ['./entry.component.scss'],
  standalone: false
})
export class EntryComponent implements OnInit {
  entryForm!: FormGroup;

  InputTypeEnum = InputTypeEnum;
  LogoTypeEnum = LogoTypeEnum;
  genderOptions = [
    { label: 'Erkek', value: GenderTypeEnum.Male },
    { label: 'Kadın', value: GenderTypeEnum.Female },
    { label: 'Diğer', value: GenderTypeEnum.Other }
  ];

  companyInputType = InputTypeEnum.AutoComplete;
  companyLogo: LogoTypeEnum = LogoTypeEnum.CO2Notr;
  companyOptions: { label: string; value: number }[] = [];

  constructor(
    private fb: FormBuilder,
    private appState: AppStateService,
    private toastService: ToastService,
    private timeLineService: TimelineService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.entryForm = this.fb.group({
      companyName: ['', Validators.required],
      department: ['', Validators.required],
      fullName: ['', Validators.required],
      eposta: ['', [Validators.required, Validators.email]],
      genderTypeID: [null, Validators.required],
      companyInputTypeCheckbox: [false]
    });

    this.companyOptions = Object.keys(CompanyTypeEnum)
      .filter(key => isNaN(Number(key)))
      .map(key => ({
        label: key,
        value: Number(CompanyTypeEnum[key as keyof typeof CompanyTypeEnum])
      }));

    this.companyInputType = Number(localStorage.getItem('inputType')) || InputTypeEnum.Input;
    this.companyLogo = Number(localStorage.getItem('logoType')) || LogoTypeEnum.CO2Notr;
    this.getCompanyInputType();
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
  getCompanyInputType(): InputTypeEnum {
    if (this.companyInputType === InputTypeEnum.Input) {
      this.entryForm.get('companyInputTypeCheckbox')?.setValue(false);
      return InputTypeEnum.Input;
    }
    if (this.companyInputType === InputTypeEnum.AutoComplete) {
      this.entryForm.get('companyInputTypeCheckbox')?.setValue(true);
      return InputTypeEnum.AutoComplete;
    }
    return InputTypeEnum.AutoComplete;
  }

  toggleCompanyInputType(event: any): void {
    (event.target as HTMLInputElement).checked ? this.companyInputType = this.companyInputType = InputTypeEnum.AutoComplete : this.companyInputType = this.companyInputType = InputTypeEnum.Input
  }
  isInvalid(controlName: string) {
    const c = this.entryForm.get(controlName);
    return c?.invalid && (c.dirty || c.touched);
  }
  onSubmit(): void {
    if (this.entryForm.invalid) {
      this.entryForm.markAllAsTouched();
      this.toastService.error('Lütfen tüm zorunlu alanları doğru doldurun!');
      return;
    }
    const formValues = this.entryForm.value;
    const companyData: CompanyDto = {
      companyName: formValues.companyName,
      companyNameInputTypeID: this.companyInputType,
      companyLogoTypeID: formValues.companyName == "Akbank" ? LogoTypeEnum.Akbank : formValues.companyName == "Borusan" ? LogoTypeEnum.Borusan : LogoTypeEnum.CO2Notr,
      userID: this.appState.getUserID()
    };
    localStorage.setItem('inputType', companyData.companyNameInputTypeID!.toString());
    localStorage.setItem('logoType', companyData.companyLogoTypeID!.toString());

    const userData: UserDto = {
      fullName: formValues.fullName,
      eposta: formValues.eposta,
      genderTypeID: formValues.genderTypeID,
      userID: this.appState.getUserID()
    };

    this.toastService.success('Bilgiler kaydedildi! Sonraki aşamaya yönlendiriliyorsunuz.');
    this.router.navigate(['/footPrint/transport'])
    this.timeLineService.setStep(0)
  }
}
