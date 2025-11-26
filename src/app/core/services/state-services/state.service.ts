// src/app/core/services/app-state.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CompanyDto } from '../../service-models/dto/companyDto';
import { InputTypeEnum } from '../../enums/module-enums/inputTypeEnum';
import { LogoTypeEnum } from '../../enums/module-enums/logoTypeEnum';
import { UserDto } from '../../service-models/dto/userDto';
import { TransportDto } from '../../service-models/dto/transportDto';
import { SpendingDto } from '../../service-models/dto/spendingDto';
import { TransportTravelVecihleDto } from '../../service-models/dto/transportTravelVehicleDto';

@Injectable({
  providedIn: 'root'
})
export class AppStateService {
  private userID!: string;
  private transportID!: string;

 

  constructor() {
    if (!this.userID) {
      this.userID = this.generateGUID();
    }
        if (!this.transportID) {
      this.transportID = this.generateGUID();
    }
  }

  private generateGUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

  // ----- USERID GET/SET -----
  setUserID(id: string) {
    this.userID = id;
  }

  getUserID(): string {
    return this.userID;
  }

    setTransportID(id: string) {
    this.transportID = id;
  }

  getTransportID(): string {
    return this.transportID;
  }







  //for travel
  // --- ek ID sayaçları (numeric ids) ---
  private transportTravelVehicleIdCounter = 1;
  private transportTravelVehicleFlightRegionIdCounter = 1;
  private transportTravelVehicleKmIdCounter = 1;

  // generatorlar
  generateTransportTravelVehicleID(): number {
    return this.transportTravelVehicleIdCounter++;
  }

  generateTransportTravelVehicleFlightRegionID(): number {
    return this.transportTravelVehicleFlightRegionIdCounter++;
  }

  generateTransportTravelVehicleKmID(): number {
    return this.transportTravelVehicleKmIdCounter++;
  }

  // (opsiyonel) son üretilenleri alma (debug/inspect)
  getLastTransportTravelVehicleID(): number {
    return this.transportTravelVehicleIdCounter - 1;
  }
  getLastTransportTravelVehicleFlightRegionID(): number {
    return this.transportTravelVehicleFlightRegionIdCounter - 1;
  }
  getLastTransportTravelVehicleKmID(): number {
    return this.transportTravelVehicleKmIdCounter - 1;
  }
}
