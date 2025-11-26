import { TransportTypeEnum } from "../../../enums/module-enums/transportTypeEnum";

export interface TransportListItem {
    transportID?: string;
    userID?: string;
    transportTypeID?: TransportTypeEnum;
    kmForTransport?: number;
    userFullName?: string;
    transportType?: string;
}