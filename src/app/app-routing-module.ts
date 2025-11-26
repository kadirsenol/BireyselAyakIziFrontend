// app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: 'footPrint',
        loadChildren: () =>
          import('./modules/footPrint/footPrint.module').then(m => m.FootPrintModule)
      },
      {
        path: '',
        redirectTo: 'footPrint', // uygulama açıldığında footPrint yönlensin
        pathMatch: 'full'
      }
    ]
  },
  { path: '**', redirectTo: '' } // bilinmeyen path'ler root'a yönlensin
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
