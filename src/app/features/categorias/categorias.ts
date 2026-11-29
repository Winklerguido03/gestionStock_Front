import { Component, inject, OnInit, signal } from '@angular/core';
import { CategoriaService } from '../../core/services/categoria.service';
import { Categoria } from '../../core/models/categoria';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-categorias',
  imports: [FormsModule],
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

nuevaCategoria = {
  nombreCategoria: '',
};

abrirModalNuevaCategoria(): void {
  this.mostrarModalNuevaCategoria = true;
  this.errorNuevaCategoria = '';
  this.nuevaCategoria = {
    nombreCategoria: '',
  };


}

cerrarModalNuevaCategoria(): void {
  this.mostrarModalNuevaCategoria = false;
  this.errorNuevaCategoria = '';
}

guardarNuevaCategoria(): void {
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

}
