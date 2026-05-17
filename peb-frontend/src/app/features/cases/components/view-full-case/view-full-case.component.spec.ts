import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewFullCaseComponent } from './view-full-case.component';

describe('ViewFullCaseComponent', () => {
  let component: ViewFullCaseComponent;
  let fixture: ComponentFixture<ViewFullCaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewFullCaseComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewFullCaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
