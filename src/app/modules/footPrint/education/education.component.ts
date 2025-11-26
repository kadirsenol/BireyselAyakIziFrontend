import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EducationTypeEnum } from '../../../core/enums/module-enums/educationTypeEnum';
import { ToastService } from '../../../core/services/toast-service/toast.service';
import { Router } from '@angular/router';
import { InputTypeEnum } from '../../../core/enums/module-enums/inputTypeEnum';
import { LogoTypeEnum } from '../../../core/enums/module-enums/logoTypeEnum';

@Component({
    selector: 'app-education',
    templateUrl: './education.component.html',
    styleUrls: ['./education.component.scss'],
    standalone: false
})
export class EducationComponent implements OnInit {
    educationForm!: FormGroup;

    educationOptions = [
        { label: 'Yüksek Lisans', value: EducationTypeEnum.MasterDegree, img: 'yl.png' },
        { label: 'Lisans', value: EducationTypeEnum.BachelorDegree, img: 'lisans.png' },
        { label: 'Lise', value: EducationTypeEnum.HighSchool, img: 'lise.png' },
        { label: 'İlk Okul', value: EducationTypeEnum.AssociateDegree, img: 'ilk.png' },
        { label: 'Diğer', value: EducationTypeEnum.Other, img: 'other.png' }
    ];

    selectedEducation!: EducationTypeEnum | null;
    companyInputType = InputTypeEnum.Input;
    companyLogo: LogoTypeEnum = LogoTypeEnum.CO2Notr;

    constructor(private fb: FormBuilder, private toastService: ToastService, private router: Router) { }

    ngOnInit(): void {
        this.educationForm = this.fb.group({
            educationID: [null, Validators.required]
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

    selectEducation(option: { value: EducationTypeEnum }) {
        this.selectedEducation = option.value;
        this.educationForm.patchValue({ educationID: option.value });
    }

    onSubmit(): void {
        if (this.educationForm.invalid) {
            this.toastService.error('Lütfen eğitim durumunu seçin!');
            return;
        }

        const formValues = this.educationForm.value;
        console.log('Seçilen Eğitim Durumu:', formValues.educationID);
        this.toastService.success('Bilgiler kaydedildi! Sonraki aşamaya yönlendiriliyorsunuz.');
        this.router.navigate(['/footPrint/stk'])
    }

    goBack(): void {
        window.history.back();
    }
}
