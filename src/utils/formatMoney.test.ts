import { formatMoney } from "@/utils/formatMoney";

test("formats a normal amount", () => {
  expect(formatMoney(123456)).toBe("£1,234.56");
});

test("formats a 0 value", () => {
  expect(formatMoney(0)).toBe("£0.00");
});

test("formats a large value", () => {
  expect(formatMoney(10000000000)).toBe("£100,000,000.00");
});