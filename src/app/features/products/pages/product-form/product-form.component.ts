import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { ProductService } from '../../../../core/services/product.service';
import { Product } from '../../../../core/models/product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
  form!: FormGroup;
  categories: string[] = [];
  editing = false;
  productId?: number;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    // 1. Crear formulario vacío con validaciones
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      price: [0, [Validators.required, Validators.min(0.01)]],
      category: ['', Validators.required],
      image: ['', [Validators.required, Validators.pattern(/https?:\/\/.+/)]],
      description: ['', [Validators.required, Validators.minLength(10)]]
    });

    // 2. Cargar categorías desde la API
    this.productService.getCategories().subscribe(c => this.categories = c);

    // 3. Verificar si es edición
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.editing = true;
      this.productId = Number(idParam);
      this.loadProduct(this.productId);
    }
  }

  loadProduct(id: number) {
    this.loading = true;
    this.productService.getById(id).subscribe({
      next: (p) => {
        this.form.patchValue(p);
        this.loading = false;
      },
      error: () => {
        alert('Error cargando producto');
        this.router.navigate(['/products']);
      }
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const product: Product = this.form.value;

    if (this.editing && this.productId) {
      this.productService.update(this.productId, product).subscribe({
        next: () => {
          alert('Producto actualizado con éxito');
          this.router.navigate(['/products', this.productId]);
        },
        error: () => alert('Error al actualizar producto')
      });
    } else {
      this.productService.create(product).subscribe({
        next: (newProd) => {
          alert('Producto creado con éxito');
          this.router.navigate(['/products', newProd.id]);
        },
        error: () => alert('Error al crear producto')
      });
    }
  }

  onCancel() {
    if (this.editing && this.productId) {
      this.router.navigate(['/products', this.productId]);
    } else {
      this.router.navigate(['/products']);
    }
  }
}
