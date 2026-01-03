import { Component, inject } from '@angular/core';
import { GroceryService } from '../grocery-service';
import { Router } from '@angular/router';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-product',
  imports: [ReactiveFormsModule],
  templateUrl: './add-product.html',
  styleUrl: './add-product.css',
})
export class AddProduct { 

  
  groceryService = inject(GroceryService)
  router = inject(Router)

  productForm = new FormGroup({
    name: new  FormControl('' , Validators.required),
    price: new  FormControl<number | null>(null , Validators.required),
    quantity : new FormControl<number | null>(null ,Validators.required),
    image : new FormControl('' , Validators.required)
  })

  onSubmit(){
    if(this.productForm.invalid){
      this.productForm.markAllAsTouched()
      return
    }

    this.groceryService.addGrocery(this.productForm.value as any)

    this.router.navigate(['/'])
  }

  cancel(){
      this.router.navigate(['/'])
  }
}
