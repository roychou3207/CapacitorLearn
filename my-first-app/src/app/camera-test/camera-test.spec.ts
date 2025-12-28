import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CameraTest } from './camera-test';

describe('CameraTest', () => {
  let component: CameraTest;
  let fixture: ComponentFixture<CameraTest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CameraTest]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CameraTest);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
