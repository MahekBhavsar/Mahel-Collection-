import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenBottomwear } from './men-bottomwear';

describe('MenBottomwear', () => {
  let component: MenBottomwear;
  let fixture: ComponentFixture<MenBottomwear>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenBottomwear]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenBottomwear);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
