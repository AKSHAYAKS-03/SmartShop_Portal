import { Component, OnInit, signal } from '@angular/core';

import { RouterLink } from '@angular/router';

import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-products',
  imports: [RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {

  products = signal<any[]>([]);
  loading = signal(true);

  constructor(
    private productService: ProductService
  ) {}

  ngOnInit(): void {

    this.productService
      .getProducts()
      .subscribe({
        next: (data) => {
          this.products.set(data);
          this.loading.set(false);
        },

        error: (err) => {
          console.log(err);
          this.loading.set(false);
        }
      });
  }
}



// without signals 
// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { ChangeDetectorRef } from '@angular/core';
// import { ProductService } from '../../services/product.service';
// import { Product } from '../../models/product.model';
// import { RouterLink } from '@angular/router';

// @Component({
//   selector: 'app-products',
//   imports: [CommonModule, RouterLink],
//   templateUrl: './products.html',
//   styleUrl: './products.css',
// })
// export class Products implements OnInit {

//   products: Product[] = [];
//   loading = true;

//  constructor(
//   private productService: ProductService,
//   private cdr: ChangeDetectorRef
// ) {}

//   ngOnInit(): void { //Runs when component loads.

//   console.log('Products Component Loaded');

//   this.productService
//     .getProducts()
//     .subscribe(data => {

//       console.log('API Data:', data);

//       this.products = data;
//        this.loading = false;

//       this.cdr.detectChanges();

//       console.log('Products Length:', this.products.length);

//       });
// }
// }