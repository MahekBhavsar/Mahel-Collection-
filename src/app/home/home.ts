import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  images = [
    '/img/Banner-Landscape.jpg',
    '/img/Banner2-landscape.jpg'
  ];

  index = 0;

  get currentImage() {
    return this.images[this.index];
  }

  next() {
    this.index++;
    if (this.index >= this.images.length) {
      this.index = 0;
    }
  }

  prev() {
    this.index--;
    if (this.index < 0) {
      this.index = this.images.length - 1;
    }
  }
}
