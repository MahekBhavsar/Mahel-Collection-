import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Womens } from './womens';

describe('Womens', () => {
  let component: Womens;
  let fixture: ComponentFixture<Womens>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Womens]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Womens);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
