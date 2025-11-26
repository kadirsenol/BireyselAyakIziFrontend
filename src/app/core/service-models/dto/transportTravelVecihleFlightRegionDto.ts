import { FlightRegionTypeEnum } from "../../enums/module-enums/flightRegionTypeEnum";

export interface TransportTravelVecihleFlightRegionDto {
    transportTravelVecihleFlightRegionID?: string;
    transportTravelVehicleID?: string;
    flightRegionTypeID?: FlightRegionTypeEnum;
}