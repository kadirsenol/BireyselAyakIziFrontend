import { TravelVehicleTypeEnum } from "../../enums/module-enums/travelVehicleTypeEnum";

export interface TransportTravelVecihleDto {
    transportTravelVehicleID?: string;
    transportID?: string;
    travelVehicleTypeID?: TravelVehicleTypeEnum;
}