import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';

import { Product } from '../../../../core/models/product.model';
import { ProductService } from '../../../../core/services/product.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink], // 👈 necesario para *ngIf, *ngFor y routerLink
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit, OnDestroy {
  product?: Product;
  loading = true;
  error = '';
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id) {
      this.error = 'ID inválido';
      this.loading = false;
      return;
    }

    this.productService.getById(id).pipe(takeUntil(this.destroy$)).subscribe({
      next: (data) => {
        this.product = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudo cargar el producto';
        this.loading = false;
      }
    });
  }

  backToList() {
    this.router.navigate(['/products']);
  }

  deleteProduct(id?: number) {
    if (!id) return;
    const confirmDelete = confirm('¿Seguro que deseas eliminar este producto?');
    if (confirmDelete) {
      this.productService.remove(id).subscribe({
        next: () => {
          alert('Producto eliminado');
          this.router.navigate(['/products']); // volver a la lista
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
