import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {
  searchActive: boolean = false;

  products = [
    { name: 'Cold Brew', description: 'Cold Brew', price: 120, image: 'assets/pi.jpeg' },
    { name: 'Irish Coffee', description: 'Irish Coffee', price: 150, image: 'assets/pi.jpeg' },
    { name: 'Flat White', description: 'Flat White', price: 100, image: 'assets/pi.jpeg' },
    { name: 'Macchiato', description: 'Macchiato', price: 200, image: 'assets/photos.jpg' },
    { name: 'Mocha', description: 'Mocha', price: 250, image: 'assets/photos.jpg' },
    { name: 'Latte', description: 'Latte', price: 180, image: 'assets/photos.jpg' },
    { name: 'Cappuccino', description: 'Cappuccino', price: 300, image: 'assets/po.jpg' },
    { name: 'Americano', description: 'Americano', price: 220, image: 'assets/po.jpg' },
    { name: 'Espresso', description: 'Espresso', price: 170, image: 'assets/po.jpg' }
  ];

 customers = [
  { name: 'Yasin Arafat', review: '"Great coffee, amazing ambiance!"', image: 'r1.jpg' },
  { name: 'John Doe', review: '"Best coffee in town!"', image: 'r2.webp' },
  { name: 'Jane Smith', review: '"The coffee here is exceptional!"', image: 'r3.webp' }
];

  constructor(private cartService: CartService) {}

  ngOnInit(): void {}

  addToCart(product: any): void {
    this.cartService.addToCart(product);
    alert(`${product.name} added to cart!`);
  }

  toggleSearch(): void {
    this.searchActive = !this.searchActive;
  }
}
