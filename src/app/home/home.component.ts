import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements AfterViewInit {
  title = 'Coffee Website';

products = [
  { name: 'Americano Pure', price: 25, image: 'assets/p1.png' },
  { name: 'Espresso Shot', price: 20, image: 'assets/p2.png' },
  { name: 'Cappuccino', price: 30, image: 'assets/p3.png' },
  { name: 'Latte', price: 28, image: 'assets/p4.png' },
  { name: 'Mocha', price: 35, image: 'assets/p5.png' },
  { name: 'Black Coffee', price: 18, image: 'assets/p6.png' }
];

 customers = [
  { name: 'Yasin Arafat', review: 'Amazing coffee, loved it!', image: 'rev1.jpg' },
  { name: 'Ali Khan', review: 'Best café in town!', image: 'rev2.jpg' },
  { name: 'Sara Ahmed', review: 'Coffee was fresh and aromatic.', image: 'rev3.jpg' }
];

  constructor(private cartService: CartService) {}

  ngAfterViewInit() {
    const searchIcon = document.getElementById('search-icon');
    const searchBox = document.querySelector('.search-box') as HTMLElement;

    if (searchIcon && searchBox) {
      searchIcon.addEventListener('click', () => {
        searchBox.classList.toggle('active');
      });
    }
  }

  addToCart(product: any) {
    this.cartService.addToCart(product);
    alert(product.name + ' added to cart!');
  }
}
