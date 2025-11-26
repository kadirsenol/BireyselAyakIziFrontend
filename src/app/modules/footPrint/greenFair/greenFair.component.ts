import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastService } from '../../../core/services/toast-service/toast.service';
import { Router } from '@angular/router';
import { InputTypeEnum } from '../../../core/enums/module-enums/inputTypeEnum';
import { LogoTypeEnum } from '../../../core/enums/module-enums/logoTypeEnum';

@Component({
    selector: 'app-greenFair',
    templateUrl: './greenFair.component.html',
    styleUrls: ['./greenFair.component.scss'],
    standalone: false
})
export class GreenFairComponent implements OnInit {
    greenFairForm!: FormGroup;
    greenFairOptions = [
        { label: 'Evet', value: true, img: 'greenFairYes.png' },
        { label: 'Hayır', value: false, img: 'greenFairNo.png' }
    ];
    selectedOption!: boolean | null;
    companyInputType = InputTypeEnum.Input;
    companyLogo: LogoTypeEnum = LogoTypeEnum.CO2Notr;
    constructor(private fb: FormBuilder, private toastService: ToastService, private router: Router) { }

    ngOnInit(): void {
        this.greenFairForm = this.fb.group({
            attendedBefore: [null, Validators.required],
            fairDetails: ['']
        });
        this.greenFairForm.get('attendedBefore')?.valueChanges.subscribe(val => {
            if (val === true) {
                this.greenFairForm.get('fairDetails')?.setValidators([Validators.required]);
            } else {
                this.greenFairForm.get('fairDetails')?.clearValidators();
                this.greenFairForm.get('fairDetails')?.setValue('');
            }
            this.greenFairForm.get('fairDetails')?.updateValueAndValidity();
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
        this.greenFairForm.patchValue({ attendedBefore: option.value });
    }

    isInvalid(controlName: string) {
        const c = this.greenFairForm.get(controlName);
        return c?.invalid && (c.dirty || c.touched);
    }

    onSubmit(): void {
        if (this.greenFairForm.get('attendedBefore')?.invalid) {
            this.toastService.error('Lütfen bir seçenek seçiniz!');
            return;
        }
        if (this.greenFairForm.invalid) {
            this.greenFairForm.markAllAsTouched();
            this.toastService.error('Lütfen tüm zorunlu alanları doldurun!');
            return;
        }

        console.log('Green Fair Form:', this.greenFairForm.value);
        this.toastService.success('Bilgiler kaydedildi! Sonraki aşamaya yönlendiriliyorsunuz.');
        this.router.navigate(['/footPrint/recycling'])
    }

    goBack(): void {
        window.history.back();
    }
}
