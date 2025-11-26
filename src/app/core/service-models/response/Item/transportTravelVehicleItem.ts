import { TravelVehicleTypeEnum } from "../../../enums/module-enums/travelVehicleTypeEnum";

export interface TransportTravelVecihleItem {
    transportTravelVehicleID?: string;
    transportID?: string;
    travelVehicleTypeID?: TravelVehicleTypeEnum;
    travelVehicleType?: string;
}