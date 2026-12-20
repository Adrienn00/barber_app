import { describe, expect, it } from "vitest";
import {
  addDaysToDate,
  bucharestToUtc,
  bucharestWeekRange,
  nextQuarterHourSlot,
  formatDateHu,
  formatDateTimeHu,
  toBucharestDate,
  toBucharestLocal,
  toBucharestTime,
} from "./datetime";

describe("UTC → bukaresti helyi idő", () => {
  it("nyári és téli időben is a helyi órát adja", () => {
    expect(toBucharestLocal("2026-10-24T11:00:00Z")).toBe("2026-10-24T14:00:00");
    expect(toBucharestLocal("2026-10-26T12:00:00Z")).toBe("2026-10-26T14:00:00");
    expect(toBucharestTime("2026-10-26T12:00:00Z")).toBe("14:00");
  });

  it("éjfél körül a helyi dátumot adja (nem az UTC-t)", () => {
    expect(toBucharestDate("2026-10-02T22:30:00Z")).toBe("2026-10-03");
  });
});

describe("nextQuarterHourSlot", () => {
  it("a következő negyedórától egy órán át, helyi idő szerint", () => {
    expect(nextQuarterHourSlot(new Date("2026-12-20T12:07:00Z"))).toEqual({
      date: "2026-12-20",
      startTime: "14:15",
      endTime: "15:15",
    });
    expect(nextQuarterHourSlot(new Date("2026-12-20T12:50:00Z"))).toEqual({
      date: "2026-12-20",
      startTime: "15:00",
      endTime: "16:00",
    });
  });
});

describe("bucharestWeekRange", () => {
  it("hétfő 0:00-tól a következő hétfő 0:00-ig (bukaresti idő)", () => {
    // 2026. december 20. vasárnap → a hét 12. 14-én, hétfőn kezdődik
    expect(bucharestWeekRange(new Date("2026-12-20T15:00:00Z"))).toEqual({
      from: "2026-12-13T22:00:00.000Z",
      to: "2026-12-20T22:00:00.000Z",
    });
    // Hétfő hajnal helyi idő szerint (UTC-ben még vasárnap): már az új hét
    expect(bucharestWeekRange(new Date("2026-12-20T22:30:00Z")).from).toBe("2026-12-20T22:00:00.000Z");
  });

  it("az óraátállítás hetén is helyi éjféltől éjfélig tart", () => {
    // 2026. október 25-én (vasárnap) áll át a téli időre
    expect(bucharestWeekRange(new Date("2026-10-22T10:00:00Z"))).toEqual({
      from: "2026-10-18T21:00:00.000Z",
      to: "2026-10-25T22:00:00.000Z",
    });
  });
});

describe("addDaysToDate", () => {
  it("hónap- és évváltáson, óraátállításon át is jól lép", () => {
    expect(addDaysToDate("2026-10-24", 1)).toBe("2026-10-25");
    expect(addDaysToDate("2026-10-31", 1)).toBe("2026-11-01");
    expect(addDaysToDate("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDaysToDate("2026-03-01", -1)).toBe("2026-02-28");
  });
});

describe("formatDateTimeHu", () => {
  it("magyar formátumban, bukaresti időben ír (nyári idő, UTC+3)", () => {
    expect(formatDateTimeHu(new Date("2026-10-03T11:00:00Z"))).toBe("2026. október 3., szombat 14:00");
  });

  it("téli időben UTC+2", () => {
    expect(formatDateTimeHu(new Date("2026-12-01T12:00:00Z"))).toBe("2026. december 1., kedd 14:00");
  });

  it("csak dátum", () => {
    expect(formatDateHu("2026-10-03T11:00:00Z")).toBe("2026. október 3., szombat");
  });
});

describe("bucharestToUtc – óraátállítás", () => {
  it("az őszi átállítás előtti és utáni napon is 14:00 marad a helyi idő", () => {
    // 2026-10-25 04:00 EEST → 03:00 EET
    expect(bucharestToUtc("2026-10-24T14:00").toISOString()).toBe("2026-10-24T11:00:00.000Z");
    expect(bucharestToUtc("2026-10-25T14:00").toISOString()).toBe("2026-10-25T12:00:00.000Z");
  });

  it("a tavaszi átállítás napján is helyes", () => {
    // 2026-03-29 03:00 EET → 04:00 EEST
    expect(bucharestToUtc("2026-03-28T14:00").toISOString()).toBe("2026-03-28T12:00:00.000Z");
    expect(bucharestToUtc("2026-03-29T14:00").toISOString()).toBe("2026-03-29T11:00:00.000Z");
  });
});

describe("lebegő naptár-idő", () => {
  it("a naptár 14:00-ja bukaresti 14:00 – nyáron és télen is", async () => {
    const { floatingToLocal, floatingToUtcIso } = await import("./datetime");
    const summer = new Date("2026-10-24T14:00:00Z");
    expect(floatingToLocal(summer)).toBe("2026-10-24T14:00");
    expect(floatingToUtcIso(summer)).toBe("2026-10-24T11:00:00.000Z");
    expect(floatingToUtcIso(new Date("2026-10-26T14:00:00Z"))).toBe("2026-10-26T12:00:00.000Z");
  });
});
