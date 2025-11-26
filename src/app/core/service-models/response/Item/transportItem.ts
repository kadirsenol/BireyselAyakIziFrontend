import { TransportTypeEnum } from "../../../enums/module-enums/transportTypeEnum";

export interface TransportItem {
    transportID?: string;
    userID?: string;
    transportTypeID?: TransportTypeEnum;
    kmForTransport?: number;
    userFullName?: string;
    transportType?: string;
}