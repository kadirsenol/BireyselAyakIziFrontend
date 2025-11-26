import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ToastService } from '../../../core/services/toast-service/toast.service';
import { TravelVehicleTypeEnum } from '../../../core/enums/module-enums/travelVehicleTypeEnum';
import { Router } from '@angular/router';
import { AppStateService } from '../../../core/services/state-services/state.service';
import { TimelineService } from '../../../core/services/state-services/timeLine.service';
import { InputTypeEnum } from '../../../core/enums/module-enums/inputTypeEnum';
import { LogoTypeEnum } from '../../../core/enums/module-enums/logoTypeEnum';

@Component({
  selector: 'app-travel',
  templateUrl: './travel.component.html',
  styleUrls: ['./travel.component.scss'],
  standalone: false
})
export class TravelComponent implements OnInit {
  TravelVehicleTypeEnum = TravelVehicleTypeEnum;
  companyInputType = InputTypeEnum.Input;
  companyLogo: LogoTypeEnum = LogoTypeEnum.CO2Notr;
  selectedVehicles: TravelVehicleTypeEnum[] = [];
  vehicleOptions = [
    { label: 'Uçak', type: TravelVehicleTypeEnum.Plane, img: 'plane.png' },
    { label: 'Araba', type: TravelVehicleTypeEnum.Car, img: 'car.png' },
    { label: 'Otobüs', type: TravelVehicleTypeEnum.Bus, img: 'bus.png' },
    { label: 'Tren', type: TravelVehicleTypeEnum.Train, img: 'train.png' }
  ];
  travelForm!: FormGroup;
  constructor(
    private fb: FormBuilder,
    private toast: ToastService,
    private router: Router,
    private state: AppStateService,
    private timelineService: TimelineService
  ) { }

  ngOnInit(): void {
    const atLeastOnePlaneRequired: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
      const fg = group as FormGroup;
      const domestic = fg.get('domesticCount')?.value || 0;
      const international = fg.get('internationalCount')?.value || 0;

      if (!this.selectedVehicles.includes(TravelVehicleTypeEnum.Plane)) {
        return null;
      }
      return domestic > 0 || international > 0 ? { atLeastOneRequired: false } : { atLeastOneRequired: true };
    };

    this.travelForm = this.fb.group({
      domesticCount: [0],
      domesticKm: [0],
      internationalCount: [0],
      internationalKm: [0],
      carCount: [0, [Validators.required, Validators.min(1)]],
      carKm: [0, [Validators.required, Validators.min(1)]],
      busCount: [0, [Validators.required, Validators.min(1)]],
      busKm: [0, [Validators.required, Validators.min(1)]],
      trainCount: [0, [Validators.required, Validators.min(1)]],
      trainKm: [0, [Validators.required, Validators.min(1)]],
    }, { validators: atLeastOnePlaneRequired });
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

  toggleVehicle(type: TravelVehicleTypeEnum) {
    if (this.selectedVehicles.includes(type)) {
      this.selectedVehicles = this.selectedVehicles.filter(v => v !== type);
      this.markFormUntouched(this.travelForm);
    } else {
      this.selectedVehicles.push(type);
    }
  }

  updatePlaneKm(region: 'domestic' | 'international') {
    if (region === 'domestic') {
      const count = this.travelForm.value.domesticCount || 0;
      this.travelForm.patchValue({ domesticKm: count * 1000 });
    } else {
      const count = this.travelForm.value.internationalCount || 0;
      this.travelForm.patchValue({ internationalKm: count * 3000 });
    }
  }

  updateCarKm() {
    const count = this.travelForm.value.carCount || 0;
    this.travelForm.patchValue({ carKm: count * 150 });
  }

  updateBusKm() {
    const count = this.travelForm.value.busCount || 0;
    this.travelForm.patchValue({ busKm: count * 300 });
  }

  updateTrainKm() {
    const count = this.travelForm.value.trainCount || 0;
    this.travelForm.patchValue({ trainKm: count * 300 });
  }

  goBack() {
    window.history.back();
  }

  markFormUntouched(form: FormGroup) {
    Object.keys(form.controls).forEach(key => {
      const control = form.get(key);
      if (control instanceof FormGroup) {
        this.markFormUntouched(control);
      } else {
        control?.markAsUntouched();
      }
    });
  }

  isInvalid(controlName: string) {
    const control = this.travelForm.get(controlName);
    if (((controlName === 'domesticCount' || controlName === 'internationalCount') &&
      this.travelForm.errors?.['atLeastOneRequired']) && (control!.touched || control!.dirty)) {
      return true;
    }
    return control?.invalid && (control.touched || control.dirty);
  }

  onSubmit() {
    this.travelForm.markAllAsTouched();
    if (this.selectedVehicles.length === 0) {
      this.toast.error('Lütfen bir seçenek seçiniz!');
      return;
    }
    for (const vehicle of this.selectedVehicles) {
      switch (vehicle) {
        case TravelVehicleTypeEnum.Plane:
          if (this.selectedVehicles.includes(TravelVehicleTypeEnum.Plane)) {
            const domestic = this.travelForm.value.domesticCount;
            const international = this.travelForm.value.internationalCount;
            if (domestic === 0 && international === 0) {
              this.toast.error('Uçak için en az bir seyahat adedi giriniz!');
              return;
            }
          }
          break;
        case TravelVehicleTypeEnum.Car:
          if (!this.travelForm.value.carCount) {
            this.toast.error("Lütfen araba seyahat adetini girin!");
            return;
          }
          break;
        case TravelVehicleTypeEnum.Bus:
          if (!this.travelForm.value.busCount) {
            this.toast.error("Lütfen otobüs seyahat adetini girin!");
            return;
          }
          break;
        case TravelVehicleTypeEnum.Train:
          if (!this.travelForm.value.trainCount) {
            this.toast.error("Lütfen tren seyahat adetini girin!");
            return;
          }
          break;
      }
    }

    console.log("Travel Form Data:", this.travelForm.value);
    console.log("Selected Vehicles:", this.selectedVehicles);

    this.toast.success("Bilgiler kaydedildi!");
    this.router.navigate(['/footPrint/fuel']);
    this.timelineService.setStep(2);

  }
}
