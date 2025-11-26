import { FlightRegionTypeEnum } from "../../enums/module-enums/flightRegionTypeEnum";
import { defaultSearchRequest, SearchRequest } from "../contracts/searchRequest";

export interface TransportTravelVecihleFlightRegionSearch extends SearchRequest {
    transportTravelVehicleID?: string;
    flightRegionTypeID?: FlightRegionTypeEnum;
}

export const defaultTransportTravelVecihleFlightRegionSearch: TransportTravelVecihleFlightRegionSearch = { ...defaultSearchRequest };