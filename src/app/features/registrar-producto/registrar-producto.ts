import { Component, inject, output, signal } from '@angular/core';
import { ProductoService } from '../../core/services/producto.service';
import { Producto } from '../../core/models/producto';
import { FormsModule } from '@angular/forms';
import { RegistrarCategoria } from '../registrar-categoria/registrar-categoria';
import { RegistrarProveedor } from '../registrar-proveedor/registrar-proveedor';

@Component({
  selector: 'app-registrar-producto',
  imports: [FormsModule,RegistrarCategoria,RegistrarProveedor],
  templateUrl: './registrar-producto.html',
  styleUrl: './registrar-producto.css',
})
export class RegistrarProducto {

private productoService = inject(ProductoService);

  // Avisos hacia el componente padre (Inicio)
  guardado = output<void>();
  cerrar = output<void>();

  // Listas para los <select>
  listaCategorias: { idCategoria: number; nombreCategoria: string }[] = [];
  listaProveedores: { idProveedor: number; nombreProveedor: string }[] = [];

  // Estado del formulario de Nuevo Producto
  guardandoProducto: boolean = false;
  errorNuevoProducto: string = '';

  nuevoProducto = {
    nombreProducto: '',
    precioCompra: 0,
    precioVenta: 0,
    stock: 0,
    idCategoria: 0,
    idProveedor: 0,
  };

  // Estados de sub-modales
  mostrarModalNuevaCategoria: boolean = false;
  mostrarModalNuevoProveedor: boolean = false;

  ngOnInit(): void {
    this.productoService.obtenerCategorias().subscribe((cats) => (this.listaCategorias = cats));
    this.productoService.obtenerProveedores().subscribe((provs) => (this.listaProveedores = provs));
  }

  cerrarModalNuevoProducto(): void {
    this.cerrar.emit();
  }

  guardarNuevoProducto(): void {
    if (!this.nuevoProducto.nombreProducto.trim()) {
      this.errorNuevoProducto = 'Ingresa el nombre del producto.';
      return;
    }
    if (!this.nuevoProducto.idCategoria || !this.nuevoProducto.idProveedor) {
      this.errorNuevoProducto = 'Selecciona una categoría y un proveedor.';
      return;
    }
    if (
      this.nuevoProducto.precioCompra < 0 ||
      this.nuevoProducto.precioVenta < 0 ||
      this.nuevoProducto.stock < 0
    ) {
      this.errorNuevoProducto = 'Los precios y el stock no pueden ser negativos.';
      return;
    }

    this.guardandoProducto = true;
    this.errorNuevoProducto = '';

    this.productoService
      .crearProducto({
        ...this.nuevoProducto,
        idCategoria: Number(this.nuevoProducto.idCategoria),
        idProveedor: Number(this.nuevoProducto.idProveedor),
      })
      .subscribe({
        next: () => {
          this.guardandoProducto = false;
          this.guardado.emit(); // Avisa a Inicio que guardó y cierre el modal
        },
        error: (err) => {
          this.guardandoProducto = false;
          this.errorNuevoProducto = err.error?.message || 'Error al guardar el producto.';
        },
      });
  }

  // --- SUB-MODAL CATEGORÍA ---

  abrirModalNuevaCategoria(): void {
    this.mostrarModalNuevaCategoria = true;
  }

cerrarModalNuevaCategoria(): void {
    this.cerrar.emit();
  }

  categoriaCreada(catCreada: any): void {
    this.listaCategorias = [...this.listaCategorias, catCreada];
    this.nuevoProducto.idCategoria = catCreada.idCategoria;
    this.mostrarModalNuevaCategoria = false;
  }

  // --- SUB-MODAL PROVEEDOR ---

  abrirModalNuevoProveedor(): void {
    this.mostrarModalNuevoProveedor = true;
  }

  cerrarModalNuevoProveedor(): void {
    this.cerrar.emit();
  }

  proveedorCreado(provCreado: any): void {
    this.listaProveedores = [...this.listaProveedores, provCreado];
    this.nuevoProducto.idProveedor = provCreado.idProveedor;
    this.mostrarModalNuevoProveedor = false;
  }


}
