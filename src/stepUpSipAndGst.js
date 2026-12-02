/**
 * Step-Up Mutual Fund SIP & India GST Math Reference
 * Live SIP tool: https://theoryofeverything.co.in/sip-calculator/
 * Live GST tool: https://theoryofeverything.co.in/gst-calculator/
 * Live Seller RTO Profit tool: https://theoryofeverything.co.in/ecommerce-profit-calculator/
 */
export function calculateStepUpSip(monthlySip, annualReturnPct, years, annualStepUpPct = 10) {
  const r = annualReturnPct / 100 / 12;
  let balance = 0;
  let invested = 0;
  let currentSip = monthlySip;
  for (let y = 0; y < years; y++) {
    for (let m = 0; m < 12; m++) {
      balance = (balance + currentSip) * (1 + r);
      invested += currentSip;
    }
    currentSip *= 1 + annualStepUpPct / 100;
  }
  return {
    totalInvested: Math.round(invested),
    estimatedValue: Math.round(balance),
    wealthGained: Math.round(balance - invested),
  };
}

export function splitGst(amount, gstRatePct, inclusive = false) {
  const rate = gstRatePct / 100;
  const base = inclusive ? amount / (1 + rate) : amount;
  const gst = base * rate;
  return {
    baseAmount: Number(base.toFixed(2)),
    totalGst: Number(gst.toFixed(2)),
    cgst: Number((gst / 2).toFixed(2)),
    sgst: Number((gst / 2).toFixed(2)),
    grossTotal: Number((base + gst).toFixed(2)),
  };
}
