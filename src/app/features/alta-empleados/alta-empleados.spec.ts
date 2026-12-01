import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AltaEmpleados } from './alta-empleados';

describe('AltaEmpleados', () => {
  let component: AltaEmpleados;
  let fixture: ComponentFixture<AltaEmpleados>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AltaEmpleados]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AltaEmpleados);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
