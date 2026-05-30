import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SettingToggleComponent } from './setting-toggle.component';

describe('SettingToggleComponent', () => {
  let component: SettingToggleComponent;
  let fixture: ComponentFixture<SettingToggleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SettingToggleComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SettingToggleComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
