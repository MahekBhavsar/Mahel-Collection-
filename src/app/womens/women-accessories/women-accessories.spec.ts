import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WomenAccessories } from './women-accessories';

describe('WomenAccessories', () => {
  let component: WomenAccessories;
  let fixture: ComponentFixture<WomenAccessories>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WomenAccessories]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WomenAccessories);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
