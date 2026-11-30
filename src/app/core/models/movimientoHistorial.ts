export interface MovimientoHistorial{
  idMovimiento: number;
  fecha: string;
  tipo: 'INGRESO' | 'EGRESO';
  nombreProducto: string;
  cantidad: number;
  nombreUsuario: string;
}