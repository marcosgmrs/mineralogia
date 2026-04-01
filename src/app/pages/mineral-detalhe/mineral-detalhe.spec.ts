import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MineralDetalhe } from "./mineral-detalhe";

describe("MineralDetalhe", () => {
  let component: MineralDetalhe;
  let fixture: ComponentFixture<MineralDetalhe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MineralDetalhe],
    }).compileComponents();

    fixture = TestBed.createComponent(MineralDetalhe);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
