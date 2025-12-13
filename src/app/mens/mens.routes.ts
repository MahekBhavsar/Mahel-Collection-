import { Routes } from '@angular/router';
import { Mens } from './mens';
import { Men } from '../collection/men/men';
import { MenBottomwear } from './men-bottomwear/men-bottomwear';
import { MenAccessories } from './men-accessories/men-accessories';
import { MenTopwear } from './men-topwear/men-topwear';
export const  routes :Routes= [
    {
        path: '',
        component:Mens,
        children:[
            {path:'men-topwear',component:MenTopwear},
            {path:'men-bottomwear',component:MenBottomwear},
            {path:'men-accessories',component:MenAccessories}
        ]
    }
]