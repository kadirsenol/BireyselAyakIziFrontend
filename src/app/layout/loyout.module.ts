import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LayoutComponent } from './layout.component';
import { RouterModule } from '@angular/router';
import { FooterComponent } from './footer/footer.component';
import { NavbarComponent } from './navbar/navbar.component';
import { TimelineComponent } from './timeLine/time-line.component';

@NgModule({
  declarations: [LayoutComponent, TimelineComponent, FooterComponent, NavbarComponent],
  imports: [
    CommonModule,
    RouterModule 
  ],
})
export class LayoutModule {}
