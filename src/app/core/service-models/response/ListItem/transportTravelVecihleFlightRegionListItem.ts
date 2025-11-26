import { FlightRegionTypeEnum } from "../../../enums/module-enums/flightRegionTypeEnum";

export interface TransportTravelVecihleFlightRegionListItem {
    transportTravelVecihleFlightRegionID?: string;
    transportTravelVehicleID?: string;
    flightRegionTypeID?: FlightRegionTypeEnum;
    transportTravelVehicle?: string;
    flightRegionType?: string;
}