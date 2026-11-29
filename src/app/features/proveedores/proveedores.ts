import { Component, inject, OnInit, output, signal } from '@angular/core';
import { Proveedor } from '../../core/models/proveedor';
import { ProveedorService } from '../../core/services/proveedor.service';
import { RegistrarProveedor } from '../registrar-proveedor/registrar-proveedor';

@Component({
  selector: 'app-proveedores',
  imports: [RegistrarProveedor],
  templateUrl: './proveedores.html',
  styleUrl: './proveedores.css',
})
export class Proveedores implements OnInit{

  private proveedorService = inject(ProveedorService);

  proveedores = signal<Proveedor[]>([]);
  cargando = signal<boolean>(true);
  error = signal<string | null>(null);

  mostrarModalNuevoProveedor: boolean = false;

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
    this.mostrarModalNuevoProveedor = true;
  }

  guardarProveedor(provCreado: Proveedor): void {
    this.proveedores.update((lista) => [...lista, provCreado]);
    this.mostrarModalNuevoProveedor = false;
  }

}
