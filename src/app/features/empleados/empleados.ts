import { Component, inject, OnInit, signal } from '@angular/core';
import { User } from '../../core/models/user';
import { EmpleadoService } from '../../core/services/empleado.service';
import { AltaEmpleados } from '../alta-empleados/alta-empleados';
import { ConfirmarEliminacion } from '../confirmar-eliminacion/confirmar-eliminacion';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-empleados',
  imports: [AltaEmpleados, ConfirmarEliminacion,FormsModule],
  templateUrl: './empleados.html',
  styleUrl: './empleados.css',
})
export class Empleados implements OnInit{

private empleadoService = inject(EmpleadoService);

  empleados = signal<User[]>([]);
  cargando = signal<boolean>(true);
  error = signal<string | null>(null);

  mostrarModalNuevoEmpleado: boolean = false;
  empleadoSeleccionado: User | null = null;

  ngOnInit(): void {
    this.cargarEmpleados();
  }

  cargarEmpleados(): void {
    this.cargando.set(true);
    this.empleadoService.getEmpleados().subscribe({
      next: (data) => {
        this.empleados.set(data);
        this.cargando.set(false);
      },
      error: (err) => {
        console.error('Error al traer los empleados:', err);
        this.error.set('No se pudieron cargar los empleados.');
        this.cargando.set(false);
      },
    });
  }

  abrirModalNuevoEmpleado(): void {
    this.empleadoSeleccionado = null; // Modo Crear
    this.mostrarModalNuevoEmpleado = true;
  }

  abrirEditarEmpleado(e: User): void {
    this.empleadoSeleccionado = e; // Modo Editar
    this.mostrarModalNuevoEmpleado = true;
  }

  guardarNuevoEmpleado(): void {
    this.mostrarModalNuevoEmpleado = false;
    this.empleadoSeleccionado = null;
    this.cargarEmpleados(); // Refresca la tabla con los cambios
  }

  
// MODAL ELIMINAR
empleadoAEliminar: User | null = null;
eliminando = signal<boolean>(false);
errorEliminacion = signal<string | null>(null);

abrirModalEliminar(e: User): void {
  this.empleadoAEliminar = e;
  this.errorEliminacion.set(null);
}

cerrarModalEliminar(): void {
  this.empleadoAEliminar = null;
  this.errorEliminacion.set(null);
}

confirmarEliminacion(): void {
  if (!this.empleadoAEliminar) return;

  this.eliminando.set(true);
  this.errorEliminacion.set(null);

  this.empleadoService.eliminarEmpleado(this.empleadoAEliminar.id).subscribe({
    next: () => {
      this.eliminando.set(false);
      this.cerrarModalEliminar();
      this.cargarEmpleados(); // Refresca la tabla
    },
    error: (err) => {
      this.eliminando.set(false);
      // Muestra el error adentro del modal si tiene historial asociado
      this.errorEliminacion.set(err.error?.message || 'Error al eliminar el empleado');
    },
  });
}


}
