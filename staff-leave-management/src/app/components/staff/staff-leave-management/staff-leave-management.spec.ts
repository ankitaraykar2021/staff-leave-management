import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StaffLeaveManagement } from './staff-leave-management';

describe('StaffLeaveManagement', () => {
  let component: StaffLeaveManagement;
  let fixture: ComponentFixture<StaffLeaveManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StaffLeaveManagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StaffLeaveManagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
