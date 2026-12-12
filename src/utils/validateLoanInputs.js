export const FIELDS = {
  amount: {
    label: 'Loan amount',
    min: 10000,
    max: 10000000,
    step: 10000,
    prefix: '₹',
    minText: '₹10,000',
    maxText: '₹1,00,00,000',
  },
  rate: {
    label: 'Interest rate',
    min: 0,
    max: 30,
    step: 0.1,
    suffix: '% p.a.',
    minText: '0%',
    maxText: '30%',
  },
  years: {
    label: 'Loan tenure',
    min: 1,
    max: 30,
    step: 1,
    suffix: 'years',
    minText: '1 year',
    maxText: '30 years',
    whole: true,
  },
};

export function validateField(name, raw) {
  const { label, min, max, minText, maxText, whole } = FIELDS[name];
  const text = raw.replaceAll(',', '').trim();
  if (!text) return `Enter the ${label.toLowerCase()}.`;
  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(text)) return 'Use numbers only.';
  const value = Number(text);
  if (value < min) return `${label} must be at least ${minText}.`;
  if (value > max) return `${label} can be at most ${maxText}.`;
  if (whole && !Number.isInteger(value)) return 'Enter whole years.';
  return '';
}

export const toNumber = (raw) => Number(raw.replaceAll(',', ''));
