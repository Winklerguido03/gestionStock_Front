import { Component, inject, input, OnInit, output, Signal, signal } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { FormsModule } from '@angular/forms';
import { EmpleadoService } from '../../core/services/empleado.service';
import { Empleados } from '../empleados/empleados';
import { User } from '../../core/models/user';

@Component({
  selector: 'app-alta-empleados',
  imports: [FormsModule],
  templateUrl: './alta-empleados.html',
  styleUrl: './alta-empleados.css',
})
export class AltaEmpleados implements OnInit{

  private empleadoService = inject(EmpleadoService);
 
   // Si viene con datos, estamos EDITANDO; si es null, estamos CREANDO
   empleadoEditar = input<User | null>(null);
 
   empleadoCreado = output<User>();
   cerrar = output<void>();
 
   guardandoEmpleado = signal<boolean>(false);
   errorNuevoEmpleado = signal<string> ('');
 
   nuevoEmpleado = {
     username: '',
     email: '',
     password: '',
   };
 
   ngOnInit(): void {
     const e = this.empleadoEditar();
     if (e) {
       this.nuevoEmpleado = {
         username: e.username || '',
         email: e.email || '',
         password: '',
       };
     }
   }
 
   cerrarModalNuevoEmpleado(): void {
     this.cerrar.emit();
   }
 
   guardarNuevoEmpleado(): void {
     const username = this.nuevoEmpleado.username.trim();
     const email = this.nuevoEmpleado.email.trim();
     const password = this.nuevoEmpleado.password;
     const editar = this.empleadoEditar();
     if (!username || !email) {
       this.errorNuevoEmpleado.set('Ingresa el nombre y el email');
       return;
     }

     // Si estamos CREANDO, la contraseña es obligatoria
    if (!editar && (!password || password.length < 4)) {
      this.errorNuevoEmpleado.set('Ingresa una contraseña de al menos 4 caracteres.');
      return;
    }

    // Si estamos EDITANDO y escribió algo en contraseña, validar mínimo 4 caracteres
    if (editar && password && password.length < 4) {
      this.errorNuevoEmpleado.set('La nueva contraseña debe tener al menos 4 caracteres.');
      return;
    }
 
     this.guardandoEmpleado.set(true);
     this.errorNuevoEmpleado.set('');
 
     const payload = {username,email,password};
 
     const peticion$ = editar
       ? this.empleadoService.actualizarEmpleados(editar.id, payload)
       : this.empleadoService.crearEmpleado(payload);
 
     peticion$.subscribe({
       next: (respuesta) => {
         this.guardandoEmpleado.set(false);
         this.empleadoCreado.emit(respuesta);
       },
       error: (err) => {
         this.guardandoEmpleado.set(false);
         this.errorNuevoEmpleado.set(err.error?.message || 'Error al guardar empleado.');
       },
     });
   }

}
