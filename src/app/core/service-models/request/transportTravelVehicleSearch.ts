import { TravelVehicleTypeEnum } from "../../enums/module-enums/travelVehicleTypeEnum";
import { defaultSearchRequest, SearchRequest } from "../contracts/searchRequest";

export interface TransportTravelVehicleSearch extends SearchRequest {
    transportID?: string;
    travelVehicleTypeID?: TravelVehicleTypeEnum;
}

export const defaultTransportTravelVehicleSearch: TransportTravelVehicleSearch = { ...defaultSearchRequest };