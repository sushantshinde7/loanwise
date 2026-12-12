import { yearlySchedule } from '../utils/calculateEMI.js';
import { formatCurrency } from '../utils/formatCurrency.js';

export default function Schedule({ principal, rate, years }) {
  return (
    <details className="card schedule">
      <summary>Year-by-year repayment schedule</summary>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th>Year</th>
              <th>Principal paid</th>
              <th>Interest paid</th>
              <th>Balance left</th>
            </tr>
          </thead>
          <tbody>
            {yearlySchedule(principal, rate, years).map((row) => (
              <tr key={row.year}>
                <td>{row.year}</td>
                <td>{formatCurrency(row.principal)}</td>
                <td>{formatCurrency(row.interest)}</td>
                <td>{formatCurrency(row.balance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
