import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'products',
    pathMatch: 'full'
  },
  {
    path: 'products',
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/products/pages/products-list/products-list.component')
            .then(m => m.ProductsListComponent)
      },
      {
        path: 'new',
        loadComponent: () =>
          import('./features/products/pages/product-form/product-form.component')
            .then(m => m.ProductFormComponent)
      },
      {
        path: ':id/edit',
        loadComponent: () =>
          import('./features/products/pages/product-form/product-form.component')
            .then(m => m.ProductFormComponent)
      },
      {
        path: ':id',
        loadComponent: () =>
          import('./features/products/pages/product-detail/product-detail.component')
            .then(m => m.ProductDetailComponent)
      }
    ]
  }
];
