import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class EmpleadoService {
  
private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/v1/auth/empleados';

  getEmpleados(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  crearEmpleado(empleados: { username: string, email:string, password:string}): Observable<User> {
    return this.http.post<User>(this.apiUrl, empleados);
  }

  actualizarEmpleados(id: number, empleados: { username: string ,email:string,password?:string}): Observable<User> {
  return this.http.put<User>(`${this.apiUrl}/${id}`, empleados);
}

eliminarEmpleado(id: number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/${id}`);
}

}
