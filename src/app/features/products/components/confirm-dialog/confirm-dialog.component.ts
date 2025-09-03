import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../../../core/models/product.model';


@Component({
  selector: 'app-confirm-dialog',
  templateUrl: './confirm-dialog.component.html',
  styleUrls: ['./confirm-dialog.component.css']
})
export class ConfirmDialogComponent {
  @Input() product!: Product;       // recibe del padre
  @Output() delete = new EventEmitter<number>(); // emite al padre

  onDelete() {
    this.delete.emit(this.product.id);
  }
}
