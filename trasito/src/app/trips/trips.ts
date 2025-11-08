import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-trips',
  standalone: true,
  imports: [ CommonModule],
  templateUrl: './trips.html',
  styleUrls: ['./trips.css']
})
export class Trips {
  trips = [
    {
      name: 'Bali Adventure',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
      price: '$899',
      description: '5 Nights, 6 Days — Beaches, Temples & Culture'
    },
    {
      name: 'Swiss Alps Escape',
      image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470',
      price: '$1,499',
      description: 'Explore the mountains, lakes, and scenic villages'
    },
    {
      name: 'Tokyo Discovery',
      image: 'https://images.unsplash.com/photo-1526481280698-8fcc9aee0b95',
      price: '$1,199',
      description: 'Modern cityscapes, culture, and cuisine in Japan'
    }
  ];
}
