import { Component, inject, input, OnInit, output, signal } from '@angular/core';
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
export class RegistrarProducto implements OnInit{

private productoService = inject(ProductoService);

  // Si viene con datos, estamos EDITANDO; si es null, estamos CREANDO
  productoEditar = input<any>(null);

  guardado = output<void>();
  cerrar = output<void>();

  listaCategorias = signal<{ idCategoria: number; nombreCategoria: string }[]>([]);
  listaProveedores = signal<{ idProveedor: number; nombreProveedor: string }[]>([]);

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

  mostrarModalNuevaCategoria: boolean = false;
  mostrarModalNuevoProveedor: boolean = false;

  ngOnInit(): void {
    const prod = this.productoEditar();
    if (prod) {
      this.nuevoProducto = {
        nombreProducto: prod.nombreProducto,
        precioCompra: prod.precioCompra,
        precioVenta: prod.precioVenta,
        stock: prod.stock,
        idCategoria: prod.idCategoria || 0,
        idProveedor: prod.idProveedor || 0,
      };
    }

    // Carga categorías y selecciona la del producto si estamos editando
    this.productoService.obtenerCategorias().subscribe((cats) => {
      this.listaCategorias.set(cats);
      if (prod && !this.nuevoProducto.idCategoria) {
        const encontrada = cats.find((c) => c.nombreCategoria === prod.nombreCategoria);
        if (encontrada) this.nuevoProducto.idCategoria = encontrada.idCategoria;
      }
    });

    // Carga proveedores y selecciona el del producto si estamos editando
    this.productoService.obtenerProveedores().subscribe((provs) => {
      this.listaProveedores.set(provs);
      if (prod && !this.nuevoProducto.idProveedor) {
        const encontrado = provs.find((p) => p.nombreProveedor === prod.nombreProveedor);
        if (encontrado) this.nuevoProducto.idProveedor = encontrado.idProveedor;
      }
    });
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

    const payload = {
      ...this.nuevoProducto,
      idCategoria: Number(this.nuevoProducto.idCategoria),
      idProveedor: Number(this.nuevoProducto.idProveedor),
    };

    const prod = this.productoEditar();
    const peticion$ = prod
      ? this.productoService.actualizarProducto(prod.idProducto, payload)
      : this.productoService.crearProducto(payload);

    peticion$.subscribe({
      next: () => {
        this.guardandoProducto = false;
        this.guardado.emit();
      },
      error: (err) => {
        this.guardandoProducto = false;
        this.errorNuevoProducto = err.error?.message || 'Error al guardar el producto.';
      },
    });
  }

  abrirModalNuevaCategoria(): void {
    this.mostrarModalNuevaCategoria = true;
  }

  categoriaCreada(catCreada: any): void {
    this.listaCategorias.update((lista) => [...lista, catCreada]);
    this.nuevoProducto.idCategoria = Number(catCreada.idCategoria);
    this.mostrarModalNuevaCategoria = false;
  }

  abrirModalNuevoProveedor(): void {
    this.mostrarModalNuevoProveedor = true;
  }

  proveedorCreado(provCreado: any): void {
    this.listaProveedores.update((lista) => ([...lista, provCreado]));
    this.nuevoProducto.idProveedor = Number(provCreado.idProveedor);
    this.mostrarModalNuevoProveedor = false;
  }

}
