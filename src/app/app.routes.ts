import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Men } from './collection/men/men';
import { Women } from './collection/women/women';
import { Notfound } from './notfound/notfound';
import { Contact } from './contact/contact';
import { Collection } from './collection/collection';
import { Mens } from './mens/mens';
import { Womens } from './womens/womens';
import { Accessoriess } from './collection/accessoriess/accessoriess';
import { Accessories } from './accessories/accessories';
import { Topwear } from './womens/topwear/topwear';
import { Bottomwear } from './womens/bottomwear/bottomwear';
import { WomenAccessories } from './womens/women-accessories/women-accessories';
import { Faq } from './faq/faq';
import { About } from './about/about';
import { Sampleform } from './sampleform/sampleform';

export const routes: Routes = [
  { path: 'home', component: Home },
  {
    path: 'collection', component: Collection,
    children: [
      { path: 'men', component: Men },
      { path: 'women', component: Women },
      { path: 'accessoriess', component: Accessoriess }
    ]
  },
 {path :'mens',
  loadChildren:() =>
    import('./mens/mens.routes').then(m => m.routes)
 },
  {
    path: 'womens',
    loadChildren: () =>
      import('./womens/womens.routes').then(m => m.routes)
  },
  
  { path: 'accessories', component: Accessories },
  { path: 'contact', component: Contact },
  {path:'faq',component:Faq},
  {path:'about',component:About},
  {path:'signform',component:Sampleform},
  { path: '', redirectTo: 'home', pathMatch: "full" },
  { path: '**', component: Notfound }

];
