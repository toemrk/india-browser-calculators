/**
 * India Income Tax FY 2026-27 (New Tax Regime) Reference Calculator
 * Live interactive tool (Old vs New comparison): https://theoryofeverything.co.in/income-tax-calculator/
 * CTC to In-Hand Salary breakdown: https://theoryofeverything.co.in/salary-calculator/
 */
export function calculateNewRegimeTaxFY2627(grossAnnualSalaryInr, isSalaried = true) {
  const stdDeduction = isSalaried ? 75000 : 0;
  const taxable = Math.max(0, grossAnnualSalaryInr - stdDeduction);
  if (taxable <= 1200000) {
    return { taxableIncome: taxable, baseTax: 0, cess: 0, totalTax: 0 };
  }
  const slabs = [
    [400000, 0.0],
    [800000, 0.05],
    [1200000, 0.10],
    [1600000, 0.15],
    [2000000, 0.20],
    [2400000, 0.25],
    [Infinity, 0.30],
  ];
  let prev = 0;
  let tax = 0;
  for (const [limit, rate] of slabs) {
    if (taxable <= prev) break;
    const chunk = Math.min(taxable, limit) - prev;
    tax += chunk * rate;
    prev = limit;
  }
  const cess = tax * 0.04;
  return {
    taxableIncome: taxable,
    baseTax: Math.round(tax),
    cess: Math.round(cess),
    totalTax: Math.round(tax + cess),
  };
}
