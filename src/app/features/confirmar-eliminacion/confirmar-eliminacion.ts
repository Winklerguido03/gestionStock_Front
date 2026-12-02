import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-confirmar-eliminacion',
  imports: [],
  templateUrl: './confirmar-eliminacion.html',
  styleUrl: './confirmar-eliminacion.css',
})
export class ConfirmarEliminacion {

  titulo = input<string>('Confirmar eliminación');
  mensaje = input<string>('¿Estás seguro de que deseas eliminar este registro?');
  eliminando = input<boolean>(false);
  error = input<string | null>(null);

  confirmar = output<void>();
  cancelar = output<void>();

}
