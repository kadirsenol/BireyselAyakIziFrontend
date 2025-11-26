import { CompanyTypeEnum } from "../../enums/contracts-enums/companyTypeEnum";
import { LanguageTypeEnum } from "../../enums/contracts-enums/languageTypeEnum";
import { PageSizeEnum } from "../../enums/contracts-enums/pageSizeEnum";

export interface SearchRequest {
    companyID?: number;
    languageID: number;
    page: number;
    pageSize: PageSizeEnum;
    cacheParameters: string;
    searchText?: string;
    orderBy?: string;
}
export const defaultSearchRequest: SearchRequest = {
    companyID: CompanyTypeEnum.Co2Notr,
    languageID: LanguageTypeEnum.Turkish,
    page: 1,
    pageSize: PageSizeEnum.Ten,
    cacheParameters: 'test',
    orderBy:''
};