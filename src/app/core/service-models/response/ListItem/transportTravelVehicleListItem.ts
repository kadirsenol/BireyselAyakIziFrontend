import { TravelVehicleTypeEnum } from "../../../enums/module-enums/travelVehicleTypeEnum";

export interface TransportTravelVecihleListItem {
    transportTravelVehicleID?: string;
    transportID?: string;
    travelVehicleTypeID?: TravelVehicleTypeEnum;
    travelVehicleType?: string;
}