import { Routes } from '@angular/router';
import { GroceryListComponent } from './grocery-list/grocery-list';
import { GroceryDetails } from './grocery-details/grocery-details';
import { AddProduct } from './add-product/add-product';
import { EditProduct } from './edit-product/edit-product';

export const routes: Routes = [

    {
        path:'', component: GroceryListComponent
    },
    {
        path:'item/:id', component:GroceryDetails
    },
    {
        path:'add-products' , component:AddProduct
    }
    ,

    { path: 'edit/:id', component: EditProduct
        
     }
];

 