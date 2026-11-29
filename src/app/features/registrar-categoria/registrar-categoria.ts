import { Component, inject, input, OnInit, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../core/services/producto.service';
import { CategoriaService } from '../../core/services/categoria.service';
import { Categoria } from '../../core/models/categoria';

@Component({
  selector: 'app-registrar-categoria',
  imports: [FormsModule],
  templateUrl: './registrar-categoria.html',
  styleUrl: './registrar-categoria.css',
})
export class RegistrarCategoria implements OnInit{

  private categoriaService = inject(CategoriaService);

  // Recibe la categoría a editar (si es null, crea una nueva)
  categoriaEditar = input<Categoria | null>(null);

  // Avisos hacia el componente padre (RegistrarProducto o Categorias)
  categoriaCreada = output<Categoria>();
  cerrar = output<void>();

  guardandoCategoria: boolean = false;
  errorNuevaCategoria: string = '';

  nuevaCategoria = {
    nombreCategoria: '',
  };

  ngOnInit(): void {
    const cat = this.categoriaEditar();
    if (cat) {
      this.nuevaCategoria.nombreCategoria = cat.nombreCategoria;
    }
  }

  cerrarModalNuevaCategoria(): void {
    this.cerrar.emit();
  }

  guardarNuevaCategoria(): void {
    const nombreCategoria = this.nuevaCategoria.nombreCategoria.trim();
    if (!nombreCategoria) {
      this.errorNuevaCategoria = 'Ingresa el nombre de la categoría.';
      return;
    }

    this.guardandoCategoria = true;
    this.errorNuevaCategoria = '';

    const cat = this.categoriaEditar();
    const peticion$ = cat
      ? this.categoriaService.actualizarCategoria(cat.idCategoria, { nombreCategoria })
      : this.categoriaService.crearCategoria({ nombreCategoria });

    peticion$.subscribe({
      next: (respuesta) => {
        this.guardandoCategoria = false;
        this.categoriaCreada.emit(respuesta); // Devuelve la categoría creada o editada al padre
      },
      error: (err) => {
        this.guardandoCategoria = false;
        this.errorNuevaCategoria = err.error?.message || 'Error al guardar la categoría.';
      },
    });
  }

}
