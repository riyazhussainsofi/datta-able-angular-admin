import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

// project import
import { AdminComponent } from './theme/layout/admin/admin.component';
import { GuestComponent } from './theme/layout/guest/guest.component';

const routes: Routes = [
  {
    path: '',
    component: AdminComponent,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
  path: 'dashboard',
  loadComponent: () =>
    import('./demo/dashboard/dashboard.component')
      .then((c) => c.DashboardComponent)
},

{
  path: 'products',
  loadComponent: () =>
    import('./demo/pages/products/products')
      .then((c) => c.Products)
},
{
  path: 'categories',
  loadComponent: () =>
    import('./demo/pages/categories/categories')
      .then((c) => c.Categories)
},
{
  path: 'orders',
  loadComponent: () =>
    import('./demo/pages/orders/orders')
      .then((c) => c.Orders)
},
{
  path: 'inventory',
  loadComponent: () =>
    import('./demo/pages/inventory/inventory')
      .then((c) => c.Inventory)
},
{
  path: 'suppliers',
  loadComponent: () =>
    import('./demo/pages/suppliers/suppliers')
      .then((c) => c.Suppliers)
},
{
  path: 'payments',
  loadComponent: () =>
    import('./demo/payments/payments')
    .then(m => m.Payments)
},
{
  path: 'reviews',

  loadComponent: () =>
    import('./demo/pages/reviews/reviews')
      .then(m => m.Reviews)
},
      {
        path: 'basic',
        loadChildren: () => import('./demo/ui-elements/ui-basic/ui-basic.module').then((m) => m.UiBasicModule)
      },
      {
        path: 'forms',
        loadComponent: () => import('./demo/pages/form-element/form-element').then((c) => c.FormElement)
      },
      {
        path: 'tables',
        loadComponent: () => import('./demo/pages/tables/tbl-bootstrap/tbl-bootstrap.component').then((c) => c.TblBootstrapComponent)
      },
      {
        path: 'apexchart',
        loadComponent: () => import('./demo/pages/core-chart/apex-chart/apex-chart.component').then((c) => c.ApexChartComponent)
      },
      {
        path: 'sample-page',
        loadComponent: () => import('./demo/extra/sample-page/sample-page.component').then((c) => c.SamplePageComponent)
      }
    ]
  },
  {
    path: '',
    component: GuestComponent,
    children: [
      {
        path: 'login',
        loadComponent: () => import('./demo/pages/authentication/auth-signin/auth-signin.component').then((c) => c.AuthSigninComponent)
      },
      {
        path: 'register',
        loadComponent: () => import('./demo/pages/authentication/auth-signup/auth-signup.component').then((c) => c.AuthSignupComponent)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
