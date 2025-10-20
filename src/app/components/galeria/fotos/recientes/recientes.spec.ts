import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Recientes } from './recientes';

describe('Recientes', () => {
  let component: Recientes;
  let fixture: ComponentFixture<Recientes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Recientes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Recientes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
