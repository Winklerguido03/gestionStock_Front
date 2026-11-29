import { Component, inject, output } from '@angular/core';
import { ProductoService } from '../../core/services/producto.service';
import { FormsModule } from '@angular/forms';
import { Proveedor } from '../../core/models/proveedor';

@Component({
  selector: 'app-registrar-proveedor',
  imports: [FormsModule],
  templateUrl: './registrar-proveedor.html',
  styleUrl: './registrar-proveedor.css',
})
export class RegistrarProveedor {

  proveedorCreado = output<Proveedor>();
  cerrar = output<void>();

  private productoService = inject (ProductoService)

  listaProveedores: { idProveedor: number; 
                      nombreProveedor: string;
                      email:string;
                      telefono:string;
                      direccion:string;
                    }[] = [];

  nuevoProducto = {
  nombreProducto: '',
  precioCompra: 0,
  precioVenta: 0,
  stock: 0,
  idCategoria: 0,
  idProveedor: 0
};

  //MODAL NUEVO PROVEEDOR

// Estado del modal de Nuevo Producto
mostrarModalNuevoProveedor: boolean = false;
guardandoProveedor: boolean = false;
errorNuevoProveedor: string = '';

nuevoProveedor = {
  nombreProveedor: '',
  telefono: '',
  email: '',
  direccion: ''
};

abrirModalNuevoProveedor(): void {
  this.mostrarModalNuevoProveedor = true;
  this.errorNuevoProveedor = '';
  this.nuevoProveedor = {
    nombreProveedor: '',
    telefono: '',
    email: '',
    direccion: ''
  };


}

cerrarModalNuevoProveedor(): void {
  this.cerrar.emit();
  this.errorNuevoProveedor = '';
}

guardarNuevoProveedor(): void {
  const nombreProveedor = this.nuevoProveedor.nombreProveedor.trim();
  if (!nombreProveedor) {
    this.errorNuevoProveedor = 'Ingresa el nombre del proveedor.';
    return;
  }

  this.guardandoProveedor= true;
  this.errorNuevoProveedor = '';

   
  const proveedor = {
    nombreProveedor: nombreProveedor,
    telefono: this.nuevoProveedor.telefono ? Number(this.nuevoProveedor.telefono) : undefined,
    email: this.nuevoProveedor.email.trim() || undefined,
    direccion: this.nuevoProveedor.direccion.trim() || undefined
  };

  this.productoService.crearProveedor(proveedor).subscribe({
    next: (provCreado) => {
      this.guardandoProveedor = false;
      // Agrega la nueva categoría al desplegable y la deja seleccionada
      this.listaProveedores = [...this.listaProveedores, provCreado];
      this.nuevoProducto.idProveedor = provCreado.idProveedor;
      this.cerrarModalNuevoProveedor(); // Cierra solo el modal de categoría
    },
    error: (err) => {
      this.guardandoProveedor = false;
      this.errorNuevoProveedor = err.error?.message || 'Error al guardar proveedor';
    }
  });
}

}
