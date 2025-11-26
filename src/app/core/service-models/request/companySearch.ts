import { InputTypeEnum } from "../../enums/module-enums/inputTypeEnum";
import { LogoTypeEnum } from "../../enums/module-enums/logoTypeEnum";
import { defaultSearchRequest, SearchRequest } from "../contracts/searchRequest";

export interface CompanySearch extends SearchRequest {
    userID?: string;
    companyName?: string;
    department?: string;
    companyNameInputTypeID?: InputTypeEnum;
    companyLogoTypeID?: LogoTypeEnum;
}

export const defaultCompanySearch: CompanySearch = { ...defaultSearchRequest };