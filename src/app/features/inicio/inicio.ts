import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ProductoService } from '../../core/services/producto.service';
import { Producto } from '../../core/models/producto';
import { FormsModule } from '@angular/forms';
import { RegistrarProducto } from '../registrar-producto/registrar-producto';
import { RegistrarCategoria } from '../registrar-categoria/registrar-categoria';
import { RegistrarEntradaSalidaStock } from '../registrar-entrada-salida-stock/registrar-entrada-salida-stock';

@Component({
  selector: 'app-inicio',
  imports: [FormsModule, RegistrarProducto, RegistrarEntradaSalidaStock],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio implements OnInit{

  private productoService = inject(ProductoService);

  // Listado y estados de carga
  productos = signal<Producto[]>([]);
  productosOriginales: Producto[] = [];
  cargando = signal<boolean>(true);
  error = signal<string | null>(null);

  // Filtros y ordenamiento
  textoBusqueda = signal<string>('');
  categoriaSeleccionada = signal<string>('');
  proveedorSeleccionado = signal<string>('');
  ordenStock = signal<string>('defecto'); // 'defecto' | 'menor' | 'mayor'

  categoriasFiltro = signal<string[]>([]);
  proveedoresFiltro = signal<string[]>([]);

  // Estados de ventanas modales
  mostrarModalNuevoProducto = false;
  productoSeleccionado: Producto | null = null;
  tipoMovimiento: 'INGRESO' | 'EGRESO' = 'INGRESO';
  productoAEditar: Producto | null = null;

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.cargando.set(true);
    this.productoService.getProductos().subscribe({
      next: (data) => {
        this.productosOriginales = [...data];
        this.categoriasFiltro.set(
          [...new Set(data.map((p) => p.nombreCategoria).filter(Boolean))].sort()
        );
        this.proveedoresFiltro.set(
          [...new Set(data.map((p) => p.nombreProveedor).filter(Boolean))].sort()
        );
        this.aplicarFiltrosYOrden();
        this.cargando.set(false);
      },
      error: (err) => {
        console.error('Error al traer productos:', err);
        this.error.set('No se pudieron cargar los productos.');
        this.cargando.set(false);
      },
    });
  }

  // --- FILTROS Y ORDENAMIENTO ---

  buscarProducto(texto: string): void {
    this.textoBusqueda.set(texto);
    this.aplicarFiltrosYOrden();
  }

  filtrarPorCategoria(categoria: string): void {
    this.categoriaSeleccionada.set(categoria);
    this.aplicarFiltrosYOrden();
  }

  filtrarPorProveedor(proveedor: string): void {
    this.proveedorSeleccionado.set(proveedor);
    this.aplicarFiltrosYOrden();
  }

  cambiarOrdenStock(valor: string): void {
    this.ordenStock.set(valor);
    this.aplicarFiltrosYOrden();
  }

  limpiarFiltros(): void {
    this.textoBusqueda.set('');
    this.categoriaSeleccionada.set('');
    this.proveedorSeleccionado.set('');
    this.ordenStock.set('defecto');
    this.aplicarFiltrosYOrden();
  }

  private aplicarFiltrosYOrden(): void {
    let resultado = [...this.productosOriginales];

    const termino = this.textoBusqueda().toLowerCase().trim();
    if (termino !== '') {
      resultado = resultado.filter((p) =>
        p.nombreProducto.toLowerCase().includes(termino)
      );
    }

    const cat = this.categoriaSeleccionada();
    if (cat !== '') {
      resultado = resultado.filter((p) => p.nombreCategoria === cat);
    }

    const prov = this.proveedorSeleccionado();
    if (prov !== '') {
      resultado = resultado.filter((p) => p.nombreProveedor === prov);
    }

    const orden = this.ordenStock();
    if (orden === 'menor') {
      resultado.sort((a, b) => a.stock - b.stock);
    } else if (orden === 'mayor') {
      resultado.sort((a, b) => b.stock - a.stock);
    }

    this.productos.set(resultado);
  }

  // --- MODALES ---

  abrirModalNuevoProducto(): void {
    this.mostrarModalNuevoProducto = true;
    this.productoAEditar = null; // Modo Crear
  }

  abrirEditarProducto(prod: Producto): void {
  this.productoAEditar = prod; // Modo Editar
  this.mostrarModalNuevoProducto = true;
}

  guardarNuevoProducto(): void {
    this.mostrarModalNuevoProducto = false;
    this.productoAEditar = null;
    this.cargarProductos();
  }

  abrirMovimiento(producto: Producto, tipo: 'INGRESO' | 'EGRESO'): void {
    this.productoSeleccionado = producto;
    this.tipoMovimiento = tipo;
  }

  movimientoGuardado(): void {
    this.productoSeleccionado = null;
    this.cargarProductos();
  }

}
