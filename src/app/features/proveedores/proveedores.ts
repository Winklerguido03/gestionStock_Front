import { Component, inject, OnInit, output, signal } from '@angular/core';
import { Proveedor } from '../../core/models/proveedor';
import { ProveedorService } from '../../core/services/proveedor.service';
import { RegistrarProveedor } from '../registrar-proveedor/registrar-proveedor';
import { ConfirmarEliminacion } from '../confirmar-eliminacion/confirmar-eliminacion';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-proveedores',
  imports: [RegistrarProveedor, ConfirmarEliminacion,FormsModule],
  templateUrl: './proveedores.html',
  styleUrl: './proveedores.css',
})
export class Proveedores implements OnInit{

  private proveedorService = inject(ProveedorService);

  proveedores = signal<Proveedor[]>([]);
  cargando = signal<boolean>(true);
  error = signal<string | null>(null);

  mostrarModalNuevoProveedor: boolean = false;
  proveedorSeleccionado: Proveedor | null = null;

  ngOnInit(): void {
    this.cargarProveedores();
  }

  cargarProveedores(): void {
    this.cargando.set(true);
    this.proveedorService.getProveedores().subscribe({
      next: (data) => {
        this.proveedores.set(data);
        this.cargando.set(false);
      },
      error: (err) => {
        console.error('Error al traer los proveedores:', err);
        this.error.set('No se pudieron cargar los proveedores.');
        this.cargando.set(false);
      },
    });
  }

  abrirModalNuevoProveedor(): void {
    this.proveedorSeleccionado = null; // Modo Crear
    this.mostrarModalNuevoProveedor = true;
  }

  abrirEditarProveedor(prov: Proveedor): void {
    this.proveedorSeleccionado = prov; // Modo Editar
    this.mostrarModalNuevoProveedor = true;
  }

  guardarProveedor(): void {
    this.mostrarModalNuevoProveedor = false;
    this.proveedorSeleccionado = null;
    this.cargarProveedores(); // Refresca la tabla con los cambios
  }

  eliminarProveedor(prov: Proveedor): void {
  if (!confirm(`¿Seguro que deseas eliminar "${prov.idProveedor}"?`)) {
    return;
  }

  this.error.set(null);
  this.proveedorService.eliminarProveedor(prov.idProveedor).subscribe({
    next: () => {
      this.cargarProveedores(); // Refresca la tabla al instante
    },
    error: (err) => {
      // Muestra el mensaje exacto del backend ("No se puede eliminar... tiene productos asociados")
      this.error.set(err.error?.message || 'Error al eliminar el proveedor.');
    },
  });
}

//MODAL ELIMINAR
proveedorAEliminar: Proveedor | null = null;
eliminando = signal<boolean>(false);
errorEliminacion = signal<string | null>(null);

abrirModalEliminar(prov: Proveedor): void {
  this.proveedorAEliminar = prov;
  this.errorEliminacion.set(null);
}

cerrarModalEliminar(): void {
  this.proveedorAEliminar = null;
  this.errorEliminacion.set(null);
}

confirmarEliminacion(): void {
  if (!this.proveedorAEliminar) return;

  this.eliminando.set(true);
  this.errorEliminacion.set(null);

  this.proveedorService.eliminarProveedor(this.proveedorAEliminar.idProveedor).subscribe({
    next: () => {
      this.eliminando.set(false);
      this.cerrarModalEliminar();
      this.cargarProveedores(); // Refresca la tabla
    },
    error: (err) => {
      this.eliminando.set(false);
      // Muestra el error adentro del modal si tiene productos asociados
      this.errorEliminacion.set(err.error?.message || 'Error al eliminar el proveedor');
    },
  });
}

}
