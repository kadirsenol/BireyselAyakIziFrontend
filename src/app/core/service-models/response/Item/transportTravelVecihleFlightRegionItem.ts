import { FlightRegionTypeEnum } from "../../../enums/module-enums/flightRegionTypeEnum";

export interface TransportTravelVecihleFlightRegionItem {
    transportTravelVecihleFlightRegionID?: string;
    transportTravelVehicleID?: string;
    flightRegionTypeID?: FlightRegionTypeEnum;
    transportTravelVehicle?: string;
    flightRegionType?: string;
}