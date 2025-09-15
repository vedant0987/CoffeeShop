import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],   // 👈 Ye add karo
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  teamMembers = [
    { name: 'John Doe', img: 'assets/r1.jpg', quote: 'The coffee here is unparalleled...' },
    { name: 'Jane Smith', img: 'assets/r2.webp', quote: 'Such a charming place!...' },
    { name: 'Michael Johnson', img: 'assets/r3.webp', quote: 'This cafe captures the essence...' }
  ];

  reviews = [
    { text: 'I love the ambiance...', author: 'Linda, Regular Customer' },
    { text: 'The pastries are amazing...', author: 'Mike, Food Enthusiast' },
    { text: 'This cafe feels like a second home...', author: 'Sarah, Coffee Lover' }
  ];
}
