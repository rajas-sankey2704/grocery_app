import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { GroceryService } from '../grocery-service';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';

@Component({
  selector: 'app-grocery-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ButtonModule,
    DialogModule
  ],
  templateUrl: './grocery-list.html',
  styleUrl: './grocery-list.css'
})
export class GroceryListComponent {
  @Input() message : string = ''
  groceryService = inject(GroceryService);

  visible = false;
  selectedItem: any = null;

  get groceries() {
    return this.groceryService.getGroceries();
  }

  viewHandle(item: any) {
    console.log('View clicked:', item); 
    this.selectedItem = item;
    this.visible = true;
  }


  deleteItem(id: number) {
    this.groceryService.deleteGrocery(id);
  }
}
