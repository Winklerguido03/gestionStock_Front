import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  private router = inject(Router);

  public authService = inject(AuthService);

  cerrarSesion(): void {
    localStorage.removeItem('token'); // Borra el JWT guardado (usa la misma clave que en tu AuthService)
    this.router.navigate(['/login']);
  }

 

}
