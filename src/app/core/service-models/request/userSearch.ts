import { AgeTypeEnum } from "../../enums/module-enums/ageTypeEnum";
import { EducationTypeEnum } from "../../enums/module-enums/educationTypeEnum";
import { GenderTypeEnum } from "../../enums/module-enums/genderTypeEnum";
import { defaultSearchRequest, SearchRequest } from "../contracts/searchRequest";

export interface UserSearch extends SearchRequest {
fullName?:string;
eposta?:string;
genderTypeID?:GenderTypeEnum;
ageTypeID?: AgeTypeEnum;
educationTypeID?: EducationTypeEnum;
isHaveStk?: Boolean;
isHaveGreenFair?: Boolean;
descriptionForGreenFair?: string; //isHaveGreenFair göre zorunlu olmalı
isRecycle?: Boolean;
isCompost?: Boolean;
isForester?: Boolean;
quantityForForester?: number; //isForester göre zorunlu olmalı
}

export const defaultUserSearch: UserSearch = { ...defaultSearchRequest };