import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms'; 
import { GroceryService } from '../grocery-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit-product',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-product.html',
  styleUrl: './edit-product.css',
})
export class EditProduct implements OnInit {
  private groceryService = inject(GroceryService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  
  productForm = this.fb.group({
    name: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0.1)]],
    quantity: [0, [Validators.required, Validators.min(1)]],
    image: ['', Validators.required]
  });

  isSaving = signal(false);
  
  productId: number = 0;

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    
    if (idParam) {
      this.productId = Number(idParam);
      
      const currentItem = this.groceryService.getGroceryById(this.productId);
      
      if (currentItem) {
        this.productForm.patchValue({
          name: currentItem.name,
          price: currentItem.price,
          quantity: currentItem.quantity,
          image: currentItem.image
        });
      }
    }
  }

  onUpdate() {
    if (this.productForm.valid) {
      
      
      this.isSaving.set(true);

      const updatedValues = {
        name: this.productForm.value.name!,
        price: this.productForm.value.price!,
        quantity: this.productForm.value.quantity!,
        image: this.productForm.value.image!
      };

      this.groceryService.updateGrocery(this.productId, updatedValues);

      setTimeout(() => {
        this.router.navigate(['/']);
        this.isSaving.set(false); 
      }, 500);
    }
  }

  cancel() {
    this.router.navigate(['/']);
  }
}