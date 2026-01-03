import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { GroceryService } from '../grocery-service'; 

@Component({
  selector: 'app-grocery-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './grocery-details.html',
  styleUrl: './grocery-details.css'
})
export class GroceryDetails implements OnInit {
  
  private route = inject(ActivatedRoute);
  private groceryService = inject(GroceryService);
  
  product: any = null;

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    const allGroceries = this.groceryService.getGroceries();
    this.product = allGroceries.find(item => item.id === id);
  }
}