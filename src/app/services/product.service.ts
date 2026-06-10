import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product } from '../models/product.model';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class ProductService {

  private apiUrl = 'https://dummyjson.com/products';

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {

  return this.http
    .get<any>(this.apiUrl)
    .pipe(
      map(response => response.products),
      catchError(error => {
        console.error('Error fetching products:', error);
        return throwError(() => new Error('Failed to fetch products. Please try again later.'));
      })
    );
}

getProductById(id: number): Observable<Product> {

  return this.http.get<Product>(
    `${this.apiUrl}/${id}`
  ).pipe(
    catchError(error => {
      console.error(`Error fetching product ${id}:`, error);
      return throwError(() => new Error('Failed to fetch product details. Please try again later.'));
    })
  );
}

}

// map() transforms the response into a different format. In our project, it extracts only the products array from the API response.
