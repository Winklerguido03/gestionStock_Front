import { Component, inject, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../core/services/producto.service';

@Component({
  selector: 'app-registrar-categoria',
  imports: [FormsModule],
  templateUrl: './registrar-categoria.html',
  styleUrl: './registrar-categoria.css',
})
export class RegistrarCategoria {

  cerrar = output<void>();

  private productoService = inject(ProductoService)

  listaCategorias: { idCategoria: number; nombreCategoria: string }[] = [];

  nuevoProducto = {
  nombreProducto: '',
  precioCompra: 0,
  precioVenta: 0,
  stock: 0,
  idCategoria: 0,
  idProveedor: 0
};
//MODAL NUEVA CATEGORIA

// Estado del modal de Nuevo Proveedor
mostrarModalNuevaCategoria: boolean = false;
guardandoCategoria: boolean = false;
errorNuevaCategoria: string = '';

nuevaCategoria = {
  nombreCategoria: '',
};

abrirModalNuevaCategoria(): void {
  this.mostrarModalNuevaCategoria = true;
  this.errorNuevaCategoria = '';
  this.nuevaCategoria = {
    nombreCategoria: '',
  };


}

cerrarModalNuevaCategoria(): void {
  this.cerrar.emit();
  this.errorNuevaCategoria = '';
}

guardarNuevaCategoria(): void {
  const nombreCategoria = this.nuevaCategoria.nombreCategoria.trim();
  if (!nombreCategoria) {
    this.errorNuevaCategoria = 'Ingresa el nombre del proveedor.';
    return;
  }

  this.guardandoCategoria = true;
  this.errorNuevaCategoria = '';

  this.productoService.crearCategoria(nombreCategoria).subscribe({
    next: (catCreada) => {
      this.guardandoCategoria = false;
      // Agrega la nueva categoría al desplegable y la deja seleccionada
      this.listaCategorias = [...this.listaCategorias, catCreada];
      this.nuevoProducto.idCategoria = catCreada.idCategoria;
      this.cerrarModalNuevaCategoria(); // Cierra solo el modal de categoría
    },
    error: (err) => {
      this.guardandoCategoria = false;
      this.errorNuevaCategoria = err.error?.message || 'Error al guardar la categoría.';
    }
  });
}

}
