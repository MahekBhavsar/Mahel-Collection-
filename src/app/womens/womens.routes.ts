import { Routes } from '@angular/router';
import { Womens } from './womens';
import { Topwear } from './topwear/topwear';
import { Bottomwear } from './bottomwear/bottomwear';
import { WomenAccessories } from './women-accessories/women-accessories';
export const routes: Routes = [
  {
    path: '',
    component: Womens,
    children: [
      { path: 'topwear', component: Topwear },
      { path: 'bottomwear', component: Bottomwear },
      { path: 'women-accessories', component: WomenAccessories }
    ]
  }
];