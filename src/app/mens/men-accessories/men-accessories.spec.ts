import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenAccessories } from './men-accessories';

describe('MenAccessories', () => {
  let component: MenAccessories;
  let fixture: ComponentFixture<MenAccessories>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenAccessories]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenAccessories);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
