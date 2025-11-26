import { AgeTypeEnum } from "../../../enums/module-enums/ageTypeEnum";
import { EducationTypeEnum } from "../../../enums/module-enums/educationTypeEnum";
import { GenderTypeEnum } from "../../../enums/module-enums/genderTypeEnum";

export interface UserListItem {
userID?: string;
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
genderType?:string;
ageType?:string;
educationType?:string;
}