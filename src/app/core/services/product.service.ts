import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
// import { map } from 'rxjs/operators';
import { Product } from '../models/product.model';
import { environment } from '../../../environments/environment';



@Injectable({ providedIn: 'root' })
export class ProductService {
  private base = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  
  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.base}/products`);
  }

  getById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.base}/products/${id}`);
  }

  create(product: Product): Observable<Product> {
    return this.http.post<Product>(`${this.base}/products`, product);
  }

  update(id: number, product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.base}/products/${id}`, product);
  }

  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/products/${id}`);
  }

  getCategories(): Observable<string[]> {
    return this.http.get<string[]>(`${this.base}/products/categories`);
  }
}
