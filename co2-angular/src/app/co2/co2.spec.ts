import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Co2 } from './co2';

describe('Co2', () => {
  let component: Co2;
  let fixture: ComponentFixture<Co2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Co2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Co2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
