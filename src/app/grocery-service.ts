import { Injectable } from '@angular/core';

export interface GroceryItem {
  id: number;
  name: string;
  quantity: number;
  image: string;
  price: number;
}

@Injectable({
  providedIn: 'root'
})
export class GroceryService {
  private storageKey = 'grocery_app_data';
  
  private groceries: GroceryItem[] = [];

  constructor() {
    this.loadFromStorage();
  }

  getGroceries() {
    return this.groceries;
  }

  getGroceryById(id: number) {
    return this.groceries.find(item => item.id === id);
  }

  addGrocery(item: Omit<GroceryItem, 'id'>) {
    const newItem: GroceryItem = {
      id: Date.now(),
      ...item
    };
    this.groceries.push(newItem);
    this.saveToStorage();
  }

  deleteGrocery(id: number) {
    const index = this.groceries.findIndex(item => item.id === id);
    if (index !== -1) {
      this.groceries.splice(index, 1);
      this.saveToStorage();
    }
  }
updateGrocery(id: number, updates: Partial<GroceryItem>) {
    const index = this.groceries.findIndex(item => item.id === id);
    if (index !== -1) {
      this.groceries[index] = { ...this.groceries[index], ...updates };
      this.saveToStorage();
    }
  }



  private saveToStorage() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.groceries));
  }

  private loadFromStorage() {
    const data = localStorage.getItem(this.storageKey);
    if (data) {
      this.groceries = JSON.parse(data);
    } else {

      this.groceries = [
        { 
          id: 1, 
          name: "Apple", 
          quantity: 5, 
          image: "https://placehold.co/200x200?text=Apple", 
          price: 100,
        },
        { 
          id: 2, 
          name: "Milk", 
          quantity: 2, 
          image: "https://placehold.co/200x200?text=Milk", 
          price: 50,
        }
      ];
    }
  }
}