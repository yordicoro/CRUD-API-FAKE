import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, Subject, takeUntil } from 'rxjs';

import { Product } from '../../../../core/models/product.model';
import { ProductService } from '../../../../core/services/product.service';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule], // 👈 necesarios para *ngFor, *ngIf, routerLink y formControl
  templateUrl: './products-list.component.html',
  styleUrls: ['./products-list.component.scss']
})
export class ProductsListComponent implements OnInit, OnDestroy {
  products: Product[] = [];   // todos los productos
  filtered: Product[] = [];   // filtrados por búsqueda
  displayed: Product[] = [];  // página actual

  search = new FormControl('');
  private destroy$ = new Subject<void>();

  page = 1;
  pageSize = 8;

  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProducts();

    this.search.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe(text => this.applyFilter(text || ''));
  }

  loadProducts() {
    this.productService.getAll().pipe(takeUntil(this.destroy$)).subscribe({
      next: (p) => {
        this.products = p;
        this.applyFilter(this.search.value || '');
      },
      error: (err) => {
        console.error(err);
        alert('Error cargando productos');
      }
    });
  }

  applyFilter(text: string) {
    const q = text.toLowerCase().trim();
    this.filtered = this.products.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
    this.page = 1;
    this.paginate();
  }

  paginate() {
    const start = (this.page - 1) * this.pageSize;
    this.displayed = this.filtered.slice(start, start + this.pageSize);
  }

  goToDetail(id?: number) {
    if (id) {
      this.router.navigate(['/products', id]);
    }
  }

  deleteProduct(id?: number) {
    if (!id) return;
    const confirmDelete = confirm('¿Seguro que deseas eliminar este producto?');
    if (confirmDelete) {
      this.productService.remove(id).subscribe({
        next: () => {
          alert('Producto eliminado');
          this.loadProducts();
        },
        error: () => alert('Error eliminando producto')
      });
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
