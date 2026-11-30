import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink,],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

private router = inject(Router);

  cerrarSesion(): void {
    localStorage.removeItem('token'); // Borra el JWT guardado (usa la misma clave que en tu AuthService)
    this.router.navigate(['/login']);
  }

}
