import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TransportDto } from '../../../core/service-models/dto/transportDto';
import { AppStateService } from '../../../core/services/state-services/state.service';
import { ToastService } from '../../../core/services/toast-service/toast.service';
import { TransportTypeEnum } from '../../../core/enums/module-enums/transportTypeEnum';
import { Router } from '@angular/router';
import { LogoTypeEnum } from '../../../core/enums/module-enums/logoTypeEnum';
import { InputTypeEnum } from '../../../core/enums/module-enums/inputTypeEnum';

@Component({
  selector: 'app-transport',
  templateUrl: './transport.component.html',
  styleUrls: ['./transport.component.scss'],
  standalone: false
})
export class TransportComponent implements OnInit {
  transportForm!: FormGroup;

  transportOptions = [
    { label: 'Araba', value: TransportTypeEnum.Car, img: 'car.png' },
    { label: 'Otobüs', value: TransportTypeEnum.Bus, img: 'bus.png' },
    { label: 'Tren', value: TransportTypeEnum.Rail, img: 'train.png' },
    { label: 'Diğer', value: TransportTypeEnum.Other, img: 'other.png' }
  ];

  selectedTransport!: TransportTypeEnum | null;
  transportID!: string;
  companyInputType = InputTypeEnum.Input;
  companyLogo: LogoTypeEnum = LogoTypeEnum.CO2Notr;

  constructor(
    private fb: FormBuilder,
    private appState: AppStateService,
    private toastService: ToastService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.transportID = this.appState.getTransportID();

    this.transportForm = this.fb.group({
      transportTypeID: [null, Validators.required],
      kmForTransport: [null, [Validators.required, Validators.min(0)]]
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

  selectTransport(option: { value: TransportTypeEnum }) {
    this.selectedTransport = option.value;
    this.transportForm.patchValue({ transportTypeID: option.value });
  }

  isInvalid(controlName: string) {
    const c = this.transportForm.get(controlName);
    return c?.invalid && (c.dirty || c.touched);
  }

  onSubmit(): void {
    if (this.transportForm.get('transportTypeID')?.invalid) {
      this.toastService.error('Lütfen bir ulaşım tipi seçiniz!');
      return;
    }
    if (this.transportForm.invalid) {
      this.transportForm.markAllAsTouched();
      this.toastService.error('Lütfen tüm zorunlu alanları doldurun!');
      return;
    }

    const formValues = this.transportForm.value;
    const transportData: TransportDto = {
      transportID: this.transportID,
      userID: this.appState.getUserID(),
      transportTypeID: formValues.transportTypeID,
      kmForTransport: formValues.kmForTransport
    };

    localStorage.setItem('transport', JSON.stringify(transportData));
    this.toastService.success('Bilgiler kaydedildi! Sonraki aşamaya yönlendiriliyorsunuz.');
    this.router.navigate(['/footPrint/age']);
  }

  goBack(): void {
    window.history.back();
  }
}
