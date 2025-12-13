import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Bottomwear } from './bottomwear';

describe('Bottomwear', () => {
  let component: Bottomwear;
  let fixture: ComponentFixture<Bottomwear>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bottomwear]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Bottomwear);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
