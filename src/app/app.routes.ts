import { Routes, RouterLink} from '@angular/router';
import { HomeComponent } from './home/home'
import { ContactComponent } from './contact/contact'
export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'contact', component: ContactComponent },
];
