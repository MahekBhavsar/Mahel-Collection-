import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sampleform } from './sampleform';

describe('Sampleform', () => {
  let component: Sampleform;
  let fixture: ComponentFixture<Sampleform>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sampleform]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Sampleform);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
