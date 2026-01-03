import { Component, signal } from '@angular/core';
import { GroceryListComponent } from "./grocery-list/grocery-list";
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./navbar/navbar";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}
