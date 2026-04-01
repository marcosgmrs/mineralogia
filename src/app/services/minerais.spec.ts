import { TestBed } from "@angular/core/testing";

import { Minerais } from "./minerais";

describe("Minerais", () => {
  let service: Minerais;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Minerais);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
