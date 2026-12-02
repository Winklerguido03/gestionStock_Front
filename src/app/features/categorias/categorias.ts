import { Component, inject, OnInit, signal } from '@angular/core';
import { CategoriaService } from '../../core/services/categoria.service';
import { Categoria } from '../../core/models/categoria';
import { FormsModule } from '@angular/forms';
import { RegistrarCategoria } from '../registrar-categoria/registrar-categoria';
import { ConfirmarEliminacion } from '../confirmar-eliminacion/confirmar-eliminacion';

@Component({
  selector: 'app-categorias',
  imports: [FormsModule, RegistrarCategoria, ConfirmarEliminacion],
  templateUrl: './categorias.html',
  styleUrl: './categorias.css',
})
export class Categorias implements OnInit {

private categoriaService = inject(CategoriaService);

  categorias = signal<Categoria[]>([]);
  cargando = signal<boolean>(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.cargarCategorias();
  }

  cargarCategorias(): void {
    this.cargando.set(true);
    this.categoriaService.getCategorias().subscribe({
      next: (data) => {
        this.categorias.set(data);
        this.cargando.set(false);

      },
      error: (err) => {
        console.error('Error al traer las categorias:', err);
        this.error.set('No se pudieron cargar las categorias.');
        this.cargando.set(false);
      },
    });
  }

  //MODAL NUEVA CATEGORIA

// Estado del modal de Nuevo Proveedor
mostrarModalNuevaCategoria: boolean = false;
guardandoCategoria: boolean = false;
errorNuevaCategoria: string = '';

categoriaSeleccionada: Categoria | null = null;

nuevaCategoria = {
  nombreCategoria: '',
};

abrirModalNuevaCategoria(): void {
  this.categoriaSeleccionada=null; //Modo crear
  this.mostrarModalNuevaCategoria = true;
  this.errorNuevaCategoria = '';
  this.nuevaCategoria = {
    nombreCategoria: '',
  };
}

abrirEditarCategoria(cat: Categoria): void {
  this.categoriaSeleccionada = cat; // Modo Editar
  this.mostrarModalNuevaCategoria = true;
}

cerrarModalNuevaCategoria(): void {
  this.mostrarModalNuevaCategoria = false;
  this.errorNuevaCategoria = '';
}

guardarNuevaCategoria(): void {
  this.mostrarModalNuevaCategoria = false;
  this.categoriaSeleccionada = null;
  this.cargarCategorias(); // Refresca la tabla

  const nombreCategoria = this.nuevaCategoria.nombreCategoria.trim();
  if (!nombreCategoria) {
    this.errorNuevaCategoria = 'Ingresa el nombre de la categoria';
    return;
  }

  this.guardandoCategoria = true;
  this.errorNuevaCategoria = '';

  this.categoriaService.crearCategoria({nombreCategoria}).subscribe({
    next: (catCreada) => {
      this.guardandoCategoria = false;
      this.categorias.update(lista => [...lista, catCreada]); // <-- Actualiza la tabla al instante
      this.cerrarModalNuevaCategoria(); // Cierra solo el modal de categoría
    },
    error: (err) => {
      this.guardandoCategoria = false;
      this.errorNuevaCategoria = err.error?.message || 'Error al guardar la categoría.';
    }
  });
}

eliminarCategoria(cat: Categoria): void {
  if (!confirm(`¿Seguro que deseas eliminar "${cat.nombreCategoria}"?`)) {
    return;
  }

  this.error.set(null);
  this.categoriaService.eliminarCategoria(cat.idCategoria).subscribe({
    next: () => {
      this.cargarCategorias(); // Refresca la tabla al instante
    },
    error: (err) => {
      // Muestra el mensaje exacto del backend ("No se puede eliminar... tiene productos asociados")
      this.error.set(err.error?.message || 'Error al eliminar la categoría.');
    },
  });
}

// MODAL ELIMINAR
categoriaAEliminar: Categoria | null = null;
eliminando = signal<boolean>(false);
errorEliminacion = signal<string | null>(null);

abrirModalEliminar(cat: Categoria): void {
  this.categoriaAEliminar = cat;
  this.errorEliminacion.set(null);
}

cerrarModalEliminar(): void {
  this.categoriaAEliminar = null;
  this.errorEliminacion.set(null);
}

confirmarEliminacion(): void {
  if (!this.categoriaAEliminar) return;

  this.eliminando.set(true);
  this.errorEliminacion.set(null);

  this.categoriaService.eliminarCategoria(this.categoriaAEliminar.idCategoria).subscribe({
    next: () => {
      this.eliminando.set(false);
      this.cerrarModalEliminar();
      this.cargarCategorias(); // Refresca la tabla
    },
    error: (err) => {
      this.eliminando.set(false);
      // Muestra el error adentro del modal si tiene productos asociados
      this.errorEliminacion.set(err.error?.message || 'Error al eliminar la categoría.');
    },
  });
}

}
