import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { ListaContattiComponent } from './features/rubrica/lista-contatti.component';
import { FormContattoComponent } from './features/rubrica/form-contatto.component';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'rubrica', component: ListaContattiComponent },
  { path: 'rubrica/nuovo', component: FormContattoComponent },
  { path: 'rubrica/modifica/:id', component: FormContattoComponent }
];
