import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MineralCard } from "./mineral-card";

describe("MineralCard", () => {
  let component: MineralCard;
  let fixture: ComponentFixture<MineralCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MineralCard],
    }).compileComponents();

    fixture = TestBed.createComponent(MineralCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
