import { Component, inject, input, output } from '@angular/core';
import { ProductoService } from '../../core/services/producto.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registrar-entrada-salida-stock',
  imports: [FormsModule],
  templateUrl: './registrar-entrada-salida-stock.html',
  styleUrl: './registrar-entrada-salida-stock.css',
})
export class RegistrarEntradaSalidaStock {

private productoService = inject(ProductoService);

  // Datos que recibe desde el componente padre (Inicio)
  productoSeleccionado = input.required<any>();
  tipoMovimiento = input.required<'INGRESO' | 'EGRESO'>();

  // Avisos hacia el componente padre
  movimientoGuardado = output<void>();
  cerrar = output<void>();

  cantidadMovimiento: number = 1;
  motivoMovimiento: string = '';
  errorMovimiento: string = '';
  guardandoMovimiento: boolean = false;

  confirmarMovimiento(): void {
    if (this.cantidadMovimiento <= 0) {
      this.errorMovimiento = 'La cantidad debe ser mayor a 0.';
      return;
    }

    if (this.tipoMovimiento() === 'EGRESO' && this.cantidadMovimiento > this.productoSeleccionado().stock) {
      this.errorMovimiento = `No puedes sacar más de ${this.productoSeleccionado().stock} unidades.`;
      return;
    }

    this.guardandoMovimiento = true;
    this.errorMovimiento = '';

    this.productoService.registrarMovimiento({
      idProducto: this.productoSeleccionado().idProducto,
      tipo: this.tipoMovimiento(),
      cantidad: this.cantidadMovimiento,
      motivo: this.motivoMovimiento
    }).subscribe({
      next: () => {
        this.guardandoMovimiento = false;
        this.movimientoGuardado.emit(); // Avisa a Inicio que guardó y refresque la tabla
      },
      error: (err: { error: { message: string; }; }) => {
        this.guardandoMovimiento = false;
        this.errorMovimiento = err.error?.message || 'Error al registrar el movimiento.';
      }
    });
  }

}
