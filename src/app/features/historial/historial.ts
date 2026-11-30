import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ProductoService } from '../../core/services/producto.service';
import { MovimientoHistorial } from '../../core/models/movimientoHistorial';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-historial',
  imports: [DatePipe],
  templateUrl: './historial.html',
  styleUrl: './historial.css',
})
export class Historial implements OnInit{

  private productoService = inject(ProductoService);

  movimientos = signal<MovimientoHistorial[]>([]);
  filtroTipo = signal<string>('TODOS'); // 'TODOS' | 'INGRESO' | 'EGRESO'
  cargando = signal<boolean>(true);
  error = signal<string | null>(null);

  // Filtra automáticamente cuando cambias el selector de tipo
  movimientosFiltrados = computed(() => {
    const tipo = this.filtroTipo();
    if (tipo === 'TODOS') return this.movimientos();
    return this.movimientos().filter((m) => m.tipo === tipo);
  });

  ngOnInit(): void {
    this.productoService.obtenerHistorial().subscribe({
      next: (data) => {
        this.movimientos.set(data);
        this.cargando.set(false);
      },
      error: (err) => {
        console.error('Error al cargar historial:', err);
        this.error.set('No se pudo cargar el historial de movimientos.');
        this.cargando.set(false);
      },
    });
  }
}
