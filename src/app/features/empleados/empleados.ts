import { Component, inject, OnInit, signal } from '@angular/core';
import { User } from '../../core/models/user';
import { EmpleadoService } from '../../core/services/empleado.service';
import { AltaEmpleados } from '../alta-empleados/alta-empleados';

@Component({
  selector: 'app-empleados',
  imports: [AltaEmpleados],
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

  guardarEmpleado(): void {
    this.mostrarModalNuevoEmpleado = false;
    this.empleadoSeleccionado = null;
    this.cargarEmpleados(); // Refresca la tabla con los cambios
  }

  
}
