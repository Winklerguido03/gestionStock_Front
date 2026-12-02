import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Proveedores } from '../../features/proveedores/proveedores';
import { Proveedor } from '../models/proveedor';

@Injectable({
  providedIn: 'root',
})
export class ProveedorService {
  
private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/v1/proveedores';

  getProveedores(): Observable<Proveedor[]> {
    return this.http.get<Proveedor[]>(this.apiUrl);
  }

obtenerProveedores(): Observable<any[]> {
  return this.http.get<any[]>('http://localhost:8080/api/v1/proveedores');
}

crearProveedor(proveedor: {
  nombreProveedor: string;
  telefono: string;
  email: string;
  direccion: string;
}): Observable<any> {
  return this.http.post('http://localhost:8080/api/v1/proveedores', proveedor);
}

actualizarProveedor(id: number, proveedor: any): Observable<Proveedor> {
  return this.http.put<Proveedor>(`${this.apiUrl}/${id}`, proveedor);
}

eliminarProveedor(id: number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/${id}`);
}

}
