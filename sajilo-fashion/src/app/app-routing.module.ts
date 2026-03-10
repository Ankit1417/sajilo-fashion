import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home.component';
import { CategoryComponent } from './pages/category/category.component';
import { LoginComponent } from './pages/login/login.component';
import { CartComponent } from './pages/cart/cart.component';
import { SellerApplyComponent } from './pages/seller-apply/seller-apply.component';
import { AdminDashboardComponent } from './pages/admin/admindashboard/admindashboard.component';
import { SellerApplicationsComponent } from './pages/admin/seller-applications/seller-applications.component';
import { UserLayoutComponent } from './layouts/user-layout/user-layout.component';
import { SellerLayoutComponent } from './layouts/seller-layout/seller-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { SellerdashboardComponent } from './pages/seller/sellerdashboard/sellerdashboard.component';
import { AddproductComponent } from './pages/seller/addproduct/addproduct.component';
import { ProductsListComponent } from './pages/seller/products-list/products-list.component';
import { SignupComponent } from './pages/signup/signup.component';
import { EditProductComponent } from './pages/seller/edit-product/edit-product.component';
import { ProductDetailComponent } from './pages/product-detail/product-detail.component';

const routes: Routes = [
  {
    path: '',
    component: UserLayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'men', component: CategoryComponent },
      { path: 'women', component: CategoryComponent },
      { path: 'traditional', component: CategoryComponent },
      { path: 'signup', component: SignupComponent },
      { path: 'login', component: LoginComponent },
      { path: 'become-seller', component: SellerApplyComponent },
      {
        path: 'product/:id',
        component: ProductDetailComponent,
      },
    ],
  },

  {
    path: 'seller',
    component: SellerLayoutComponent,
    children: [
      { path: 'dashboard', component: SellerdashboardComponent },
      { path: 'add-product', component: AddproductComponent },
      { path: 'products', component: ProductsListComponent },
      { path: 'edit-product/:id', component: EditProductComponent },
    ],
  },

  {
    path: 'control-center',
    component: AdminLayoutComponent,
    children: [
      { path: '', component: AdminDashboardComponent },
      { path: 'sellers', component: SellerApplicationsComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
