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

}
