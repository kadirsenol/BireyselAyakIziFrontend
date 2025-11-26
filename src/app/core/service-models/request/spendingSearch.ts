import { AirConditionerHeatUnitTypeEnum } from "../../enums/module-enums/airConditionerHeatUnitTypeEnum";
import { DaysPerWeekEatingOutTypeEnum } from "../../enums/module-enums/daysPerWeekEatingOutTypeEnum";
import { defaultSearchRequest, SearchRequest } from "../contracts/searchRequest";

export interface SpendingSearch extends SearchRequest {
    userID?: string;
    monthlyGasPriceTl?: number;
    monthlyGasM3?: number;
    monthlyGatherPriceTl?: number;
    monthlyWatherM3?: number;
    monthlyElectricityPriceTl?: number;
    monthlyElectricityKwh?: number;
    isUseAirCondition?: Boolean;
    airConditionerHeatUnitTypeID?: AirConditionerHeatUnitTypeEnum;
    daysPerYearUseAirCondition?: number;
    yearlyAirConditionKwh?: number;
    weeklyWasteWaterM3?: number; //default (watherM3*80)/400
    weeklyGarbageKg?: number; //default 4.4
    daysPerMonthCarWash?: number; //default 0
    monthlyOutfitPriceTl?: number; //default 0
    monthlyCosmeticPriceTl?: number; //default 0
    monthlyPersonalCarePriceTl?: number; //default 0
    monthlyElectronicPriceTl?: number; //default 0
    monthlyBrandPriceTl?: number; //default 0
    daysPerWeekEatingOutTypeID?: DaysPerWeekEatingOutTypeEnum;
    weeklyPlantFood?: number;  // Haftada ne kadar bitkisel gıda tüketildiği (kg)
}

export const defaultSpendingSearch: SpendingSearch = { ...defaultSearchRequest };