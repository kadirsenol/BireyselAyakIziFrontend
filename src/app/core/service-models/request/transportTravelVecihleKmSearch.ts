import { defaultSearchRequest, SearchRequest } from "../contracts/searchRequest";

export interface TransportTravelVecihleKmSearch extends SearchRequest {
    transportTravelVecihleKmID?: string;
    transportTravelVehicleID?: string;
    km?: number;
}

export const defaultTransportTravelVecihleKmSearch: TransportTravelVecihleKmSearch = { ...defaultSearchRequest };