import { FIELDS, toNumber, validateField } from '../utils/validateLoanInputs.js';
import { formatCurrency } from '../utils/formatCurrency.js';

export default function LoanInputField({ name, icon: Icon, value, onChange }) {
  const { label, min, max, step, prefix, suffix, minText, maxText } = FIELDS[name];
  const error = validateField(name, value);
  const number = toNumber(value);
  const slider = value && Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : min;
  const fill = ((slider - min) / (max - min)) * 100;
  const unit = name === 'years' && number === 1 ? 'year' : suffix;

  return (
    <div className="field">
      <div className="field-top">
        <label htmlFor={name}>
          <Icon size={18} aria-hidden="true" />
          {label}
        </label>
        <div className={error ? 'box invalid' : 'box'}>
          {prefix && <span>{prefix}</span>}
          <input
            id={name}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={value}
            aria-invalid={!!error}
            aria-describedby={`${name}-note`}
            onChange={(e) => onChange(name, e.target.value)}
          />
          {unit && <span>{unit}</span>}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={slider}
        style={{ '--fill': `${fill}%` }}
        aria-label={`${label} slider`}
        onChange={(e) => onChange(name, e.target.value)}
      />
      <div className="limits">
        <span>{minText}</span>
        <span>{maxText}</span>
      </div>
      <p id={`${name}-note`} className={error ? 'note error' : 'note'} aria-live="polite">
        {error || (name === 'amount' ? formatCurrency(number) : '')}
      </p>
    </div>
  );
}
