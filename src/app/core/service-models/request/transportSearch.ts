import { TransportTypeEnum } from "../../enums/module-enums/transportTypeEnum";
import { defaultSearchRequest, SearchRequest } from "../contracts/searchRequest";

export interface TransportSearch extends SearchRequest {
    userID?: string;
    transportTypeID?: TransportTypeEnum;
    kmForTransport?: number;
}

export const defaultTransportSearch: TransportSearch = { ...defaultSearchRequest };