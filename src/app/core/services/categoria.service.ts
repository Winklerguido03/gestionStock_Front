import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Categoria } from '../models/categoria';

@Injectable({
  providedIn: 'root',
})
export class CategoriaService {
  
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/v1/categorias';

  getCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(this.apiUrl);
  }

  crearCategoria(categoria: { nombreCategoria: string }): Observable<Categoria> {
    return this.http.post<Categoria>(this.apiUrl, categoria);
  }

  actualizarCategoria(id: number, categoria: { nombreCategoria: string }): Observable<Categoria> {
  return this.http.put<Categoria>(`${this.apiUrl}/${id}`, categoria);
}

eliminarCategoria(id: number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/${id}`);
}

}
