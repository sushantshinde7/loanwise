export function calculateEMI(principal, annualRate, years) {
  const months = years * 12;
  const r = annualRate / 1200;
  const emi = r === 0 ? principal / months : (principal * r * (1 + r) ** months) / ((1 + r) ** months - 1);
  const total = emi * months;
  return { emi, total, interest: Math.max(0, total - principal) };
}

export function yearlySchedule(principal, annualRate, years) {
  const { emi } = calculateEMI(principal, annualRate, years);
  const r = annualRate / 1200;
  let balance = principal;
  return Array.from({ length: years }, (_, y) => {
    let paidPrincipal = 0;
    let paidInterest = 0;
    for (let m = 0; m < 12; m++) {
      const interest = balance * r;
      const part = Math.min(emi - interest, balance);
      balance -= part;
      paidPrincipal += part;
      paidInterest += interest;
    }
    return { year: y + 1, principal: paidPrincipal, interest: paidInterest, balance: Math.max(0, balance) };
  });
}
