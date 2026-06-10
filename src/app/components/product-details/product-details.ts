import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ProductService } from '../../services/product.service';


@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {

  product = signal<any | null>(null);

  loading = signal(true);

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) {}

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.productService
      .getProductById(id)
      .subscribe(data => {
        this.product.set(data);
        this.loading.set(false);
      });
  }
}





// without signals 
// import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { ActivatedRoute } from '@angular/router';
// import { ProductService } from '../../services/product.service';

// @Component({
//   selector: 'app-product-details',
//   imports: [CommonModule],
//   templateUrl: './product-details.html',
//   styleUrl: './product-details.css',
// })
// export class ProductDetails implements OnInit {

//   product: any = null;
//   loading = true;

//   constructor(
//     private route: ActivatedRoute,
//     private productService: ProductService,
//     private cdr: ChangeDetectorRef
//   ) {}

//   ngOnInit(): void {

//     const id = Number(
//       this.route.snapshot.paramMap.get('id')
//     );

//     this.productService
//       .getProductById(id)
//       .subscribe({
//         next: (data) => {

//           console.log('data:', data);

//           this.product = data;
//           this.loading = false;

//           this.cdr.detectChanges();
//         },

//         error: (err) => {

//           console.log(err);

//           this.loading = false;

//           this.cdr.detectChanges();
//         }
//       });
//   }
// }