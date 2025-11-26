import { NgModule } from '@angular/core';
import { FootPrintRoutingModule } from './footPrint.routing.module';
import { EntryComponent } from './entry/entry.component';
import { SharedModule } from '../../shared/shared.module';
import { TransportComponent } from './transport/transport.component';
import { AgeComponent } from './age/age.component';
import { EducationComponent } from './education/education.component';
import { StkComponent } from './skt/stk.component';
import { GreenFairComponent } from './greenFair/greenFair.component';
import { RecyclingComponent } from './recycling/recycling.component';
import { ForesterComponent } from './forester/forester.component';
import { TravelComponent } from './travel/travel.component';
import { FuelComponent } from './fuel/fuel.component';
import { AirConditionComponent } from './airCondition/airCondition.component';
import { WasteComponent } from './waste/waste.component';
import { SpendingTwoComponent } from './spendingTwo/spendingTwo.component';
import { SpendingThreeComponent } from './spendingThree/spendingThree.component';
import { ResultComponent } from './result/result.component';

@NgModule({
  declarations: [
    EntryComponent,
    TransportComponent,
    AgeComponent,
    EducationComponent,
    StkComponent,
    GreenFairComponent,
    RecyclingComponent,
    ForesterComponent,
    TravelComponent,
    FuelComponent,
    AirConditionComponent,
    WasteComponent,
    SpendingTwoComponent,
    SpendingThreeComponent,
    ResultComponent
  ],
  imports: [ SharedModule, FootPrintRoutingModule  ],
})
export class FootPrintModule {}
