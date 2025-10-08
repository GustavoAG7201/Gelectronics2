import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { MainLayout } from './layouts/main-layout/main-layout';
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { HeaderNavbar } from './components/header-navbar/header-navbar';
import { Footer } from './components/footer/footer';
import { Inicio } from './pages/inicio/inicio';
import { Ofertas } from './pages/ofertas/ofertas';
import { Acerca } from './pages/acerca/acerca';
import { Carrito } from './pages/carrito/carrito';
import { Productos } from './pages/productos/productos';
import { Login } from './pages/login/login';
import { Registro } from './pages/registro/registro';

@NgModule({
  declarations: [
    App,
    MainLayout,
    AuthLayout,
    HeaderNavbar,
    Footer,
    Inicio,
    Ofertas,
    Acerca,
    Carrito,
    Productos,
    Login,
    Registro
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
