import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Accessoriess } from './accessoriess';

describe('Accessoriess', () => {
  let component: Accessoriess;
  let fixture: ComponentFixture<Accessoriess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Accessoriess]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Accessoriess);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
