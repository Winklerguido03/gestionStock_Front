import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrarEntradaSalidaStock } from './registrar-entrada-salida-stock';

describe('RegistrarEntradaSalidaStock', () => {
  let component: RegistrarEntradaSalidaStock;
  let fixture: ComponentFixture<RegistrarEntradaSalidaStock>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarEntradaSalidaStock]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrarEntradaSalidaStock);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
