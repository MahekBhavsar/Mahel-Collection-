import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenTopwear } from './men-topwear';

describe('MenTopwear', () => {
  let component: MenTopwear;
  let fixture: ComponentFixture<MenTopwear>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenTopwear]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenTopwear);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
