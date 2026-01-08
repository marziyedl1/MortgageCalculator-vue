import { describe, it, expect } from "vitest"
import { useMortgageCalculator } from "@/composable"

describe("useMortgageCalculator", () => {
  it("calculates impliedLoan and ltv correctly", () => {
    const { form, impliedLoan, ltv } = useMortgageCalculator()

    form.propertyPrice = 200_000
    form.loanAmount = 20_000
    form.hasBroker = true

    expect(impliedLoan.value).toBeGreaterThan(0)
    expect(ltv.value).toBeGreaterThan(0)

    // impliedLoan = propertyPrice + totalCost - savings
    const expectedNotary = 2144 + 0.013 * (200_000 - 100_000)
    const expectedBroker = 200_000 * 0.0714 
    const expectedStamp = 200_000 * 0.06  

    const expectedTotalCost =
      expectedNotary + expectedBroker + expectedStamp

    const expectedLoan =
      200_000 + expectedTotalCost - 20_000

    expect(impliedLoan.value).toBeCloseTo(expectedLoan)
    expect(ltv.value).toBeCloseTo(expectedLoan / 200_000)
  })

  it("returns 0 when propertyPrice is 0", () => {
    const { impliedLoan, ltv } = useMortgageCalculator()

    expect(impliedLoan.value).toBe(0)
    expect(ltv.value).toBe(0)
  })
})
