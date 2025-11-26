// footPrint-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EntryComponent } from './entry/entry.component';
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

const routes: Routes = [
  { path: '', redirectTo: 'entry', pathMatch: 'full' }, // footPrint yazıldığında entry'e yönlendir
  { path: 'entry', component: EntryComponent },
  { path: 'transport', component: TransportComponent },
  { path: 'age', component: AgeComponent },
  { path: 'education', component: EducationComponent },
  { path: 'stk', component: StkComponent },
  { path: 'greenFair', component: GreenFairComponent },
  { path: 'recycling', component: RecyclingComponent },
  { path: 'forester', component: ForesterComponent },
  { path: 'travel', component: TravelComponent },
  { path: 'fuel', component: FuelComponent },
  { path: 'airCondition', component: AirConditionComponent },
  { path: 'waste', component: WasteComponent },
  { path: 'spendingTwo', component: SpendingTwoComponent },
  { path: 'spendingThree', component: SpendingThreeComponent },
  { path: 'result', component: ResultComponent }






];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FootPrintRoutingModule { }
