import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastService } from '../../../core/services/toast-service/toast.service';
import { Router } from '@angular/router';
import { LogoTypeEnum } from '../../../core/enums/module-enums/logoTypeEnum';
import { InputTypeEnum } from '../../../core/enums/module-enums/inputTypeEnum';

@Component({
    selector: 'app-stk',
    templateUrl: './stk.component.html',
    styleUrls: ['./stk.component.scss'],
    standalone: false
})
export class StkComponent implements OnInit {
    stkForm!: FormGroup;
    stkOptions = [
        { label: 'Evet', value: true, img: 'stkYes.png' },
        { label: 'Hayır', value: false, img: 'stkNo.png' }
    ];
    selectedOption!: boolean | null;
    companyInputType = InputTypeEnum.Input;
    companyLogo: LogoTypeEnum = LogoTypeEnum.CO2Notr;
    constructor(private fb: FormBuilder, private toastService: ToastService, private router: Router) { }

    ngOnInit(): void {
        this.stkForm = this.fb.group({
            stkMembership: [null, Validators.required]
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
        this.stkForm.patchValue({ stkMembership: option.value });
    }

    onSubmit(): void {
        if (this.stkForm.invalid) {
            this.toastService.error('Lütfen bir seçenek seçin!');
            return;
        }

        const formValues = this.stkForm.value;
        console.log('Seçilen STK Üyeliği:', formValues.stkMembership);
        this.toastService.success('Bilgiler kaydedildi! Sonraki aşamaya yönlendiriliyorsunuz.');
        this.router.navigate(['/footPrint/greenFair'])
    }

    goBack(): void {
        window.history.back();
    }
}
