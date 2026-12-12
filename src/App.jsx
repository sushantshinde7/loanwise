import { useState } from 'react';
import { Calendar, IndianRupee, Percent, RotateCcw, Landmark } from 'lucide-react';
import LoanInputField from './components/LoanInputField.jsx';
import EMIResult from './components/EMIResult.jsx';
import Schedule from './components/Schedule.jsx';
import { calculateEMI } from './utils/calculateEMI.js';
import { toNumber, validateField } from './utils/validateLoanInputs.js';

const DEFAULTS = { amount: '1000000', rate: '7.2', years: '10' };
const ICONS = { amount: IndianRupee, rate: Percent, years: Calendar };

export default function App() {
  const [values, setValues] = useState(DEFAULTS);
  const update = (name, value) => setValues((v) => ({ ...v, [name]: value }));
  const valid = Object.entries(values).every(([name, raw]) => !validateField(name, raw));
  const [principal, rate, years] = [values.amount, values.rate, values.years].map(toNumber);
  const result = valid ? calculateEMI(principal, rate, years) : null;

  return (
    <div className="page">
      <header>
        <Landmark aria-hidden="true" />
        <strong>LoanWise</strong>
        <span>Loan EMI Calculator</span>
      </header>
      <main>
        <h1>Plan your loan with clarity.</h1>
        <p className="lead">Estimate your monthly payments and understand the true cost of borrowing.</p>
        <div className="grid">
          <section className="card" aria-label="Loan details">
            {Object.keys(DEFAULTS).map((name) => (
              <LoanInputField
                key={name}
                name={name}
                icon={ICONS[name]}
                value={values[name]}
                onChange={update}
              />
            ))}
            <button type="button" onClick={() => setValues(DEFAULTS)}>
              <RotateCcw size={16} aria-hidden="true" />
              Reset values
            </button>
          </section>
          <section aria-label="Results">
            <EMIResult result={result} principal={principal} />
          </section>
        </div>
        {valid && <Schedule principal={principal} rate={rate} years={years} />}
        <p className="disclaimer">
          Disclaimer: This calculator provides an estimated EMI based on the reducing-balance method. Actual
          loan terms, processing fees, taxes and lender-specific charges may vary.
        </p>
      </main>
    </div>
  );
}
