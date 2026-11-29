import { Component, inject, input, output } from '@angular/core';
import { ProductoService } from '../../core/services/producto.service';
import { FormsModule } from '@angular/forms';
import { Proveedor } from '../../core/models/proveedor';
import { ProveedorService } from '../../core/services/proveedor.service';

@Component({
  selector: 'app-registrar-proveedor',
  imports: [FormsModule],
  templateUrl: './registrar-proveedor.html',
  styleUrl: './registrar-proveedor.css',
})
export class RegistrarProveedor {

  private proveedorService = inject(ProveedorService);

  // Si viene con datos, estamos EDITANDO; si es null, estamos CREANDO
  proveedorEditar = input<Proveedor | null>(null);

  proveedorCreado = output<Proveedor>();
  cerrar = output<void>();

  guardandoProveedor: boolean = false;
  errorNuevoProveedor: string = '';

  nuevoProveedor = {
    nombreProveedor: '',
    telefono: '',
    email: '',
    direccion: '',
  };

  ngOnInit(): void {
    const prov = this.proveedorEditar();
    if (prov) {
      this.nuevoProveedor = {
        nombreProveedor: prov.nombreProveedor || '',
        telefono: prov.telefono != null ? String(prov.telefono) : '',
        email: prov.email || '',
        direccion: prov.direccion || '',
      };
    }
  }

  cerrarModalNuevoProveedor(): void {
    this.cerrar.emit();
  }

  guardarNuevoProveedor(): void {
    const nombreProveedor = this.nuevoProveedor.nombreProveedor.trim();
    if (!nombreProveedor) {
      this.errorNuevoProveedor = 'Ingresa el nombre del proveedor.';
      return;
    }

    this.guardandoProveedor = true;
    this.errorNuevoProveedor = '';

    const payload = {
      nombreProveedor: nombreProveedor,
      telefono: this.nuevoProveedor.telefono ? String(this.nuevoProveedor.telefono) : '',
      email: this.nuevoProveedor.email.trim() || '',
      direccion: this.nuevoProveedor.direccion.trim() || '',
    };

    const prov = this.proveedorEditar();
    const peticion$ = prov
      ? this.proveedorService.actualizarProveedor(prov.idProveedor, payload)
      : this.proveedorService.crearProveedor(payload);

    peticion$.subscribe({
      next: (respuesta) => {
        this.guardandoProveedor = false;
        this.proveedorCreado.emit(respuesta);
      },
      error: (err) => {
        this.guardandoProveedor = false;
        this.errorNuevoProveedor = err.error?.message || 'Error al guardar proveedor.';
      },
    });
  }

}
