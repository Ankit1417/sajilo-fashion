import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';

import { AppRoutingModule } from './app-routing.module';

import { HomeComponent } from './pages/home/home.component';
import { CategoryComponent } from './pages/category/category.component';
import { LoginComponent } from './pages/login/login.component';
import { CartComponent } from './pages/cart/cart.component';
import { SellerApplyComponent } from './pages/seller-apply/seller-apply.component';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { AdminDashboardComponent } from './pages/admin/admindashboard/admindashboard.component';
import { SellerApplicationsComponent } from './pages/admin/seller-applications/seller-applications.component';
import { UserLayoutComponent } from './layouts/user-layout/user-layout.component';
import { SellerLayoutComponent } from './layouts/seller-layout/seller-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
// import { AdmindashboardComponent } from './pages/admindashboard/admindashboard.component';
import { SellerdashboardComponent } from './pages/seller/sellerdashboard/sellerdashboard.component';
import { AddproductComponent } from './pages/seller/addproduct/addproduct.component';
import { ProductsListComponent } from './pages/seller/products-list/products-list.component';
import { SignupComponent } from './pages/signup/signup.component';
import { EditProductComponent } from './pages/seller/edit-product/edit-product.component';
import { ProductDetailComponent } from './pages/product-detail/product-detail.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HomeComponent,
    CategoryComponent,
    LoginComponent,
    CartComponent,
    SellerApplyComponent,
    ProductCardComponent,
    AdminDashboardComponent,
    SellerApplicationsComponent,
    UserLayoutComponent,
    SellerLayoutComponent,
    AdminLayoutComponent,
    AdminDashboardComponent,
    SellerdashboardComponent,
    AddproductComponent,
    ProductsListComponent,
    SignupComponent,
    EditProductComponent,
    ProductDetailComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    RouterModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }