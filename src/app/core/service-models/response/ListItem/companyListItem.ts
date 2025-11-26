import { InputTypeEnum } from "../../../enums/module-enums/inputTypeEnum";
import { LogoTypeEnum } from "../../../enums/module-enums/logoTypeEnum";

export interface CompanyListItem {
    companyID?: string;
    userID?: string;
    companyName?: string;
    department?: string;
    companyNameInputTypeID?: InputTypeEnum;    
    companyLogoTypeID?: LogoTypeEnum;
    userFullName?: string;
}