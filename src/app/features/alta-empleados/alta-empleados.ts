import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-alta-empleados',
  imports: [FormsModule],
  templateUrl: './alta-empleados.html',
  styleUrl: './alta-empleados.css',
})
export class AltaEmpleados {

private authService = inject(AuthService);

  username = '';
  password = '';
  confirmarPassword = '';

  guardando = signal(false);
  mensajeExito = signal('');
  mensajeError = signal('');

  registrar(): void {
    this.mensajeExito.set('');
    this.mensajeError.set('');

    if (!this.username.trim() || !this.password) {
      this.mensajeError.set('Completa el usuario y la contraseña.');
      return;
    }
    if (this.password !== this.confirmarPassword) {
      this.mensajeError.set('Las contraseñas no coinciden.');
      return;
    }

    this.guardando.set(true);
    this.authService.registrarEmpleado({ username: this.username.trim(), password: this.password }).subscribe({
      next: () => {
        this.guardando.set(false);
        this.mensajeExito.set(`Empleado "${this.username.trim()}" creado correctamente.`);
        this.username = '';
        this.password = '';
        this.confirmarPassword = '';
      },
      error: (err) => {
        this.guardando.set(false);
        this.mensajeError.set(err.error?.message || 'Error al registrar el empleado.');
      },
    });
  }

}
