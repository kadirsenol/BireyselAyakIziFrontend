import { TransportTypeEnum } from "../../enums/module-enums/transportTypeEnum";

export interface TransportDto {
    transportID?: string;
    userID?: string;
    transportTypeID?: TransportTypeEnum;
    kmForTransport?: number;
}