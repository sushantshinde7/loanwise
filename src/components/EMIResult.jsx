import { formatCurrency } from '../utils/formatCurrency.js';

export default function EMIResult({ result, principal }) {
  if (!result) {
    return (
      <div className="result">
        <h2>Your Monthly EMI</h2>
        <p className="emi">—</p>
        <p>Fix the highlighted fields to see your estimate.</p>
      </div>
    );
  }
  const share = (principal / result.total) * 100;
  return (
    <div className="result">
      <h2>Your Monthly EMI</h2>
      <p className="emi">{formatCurrency(result.emi, result.emi % 1 ? 2 : 0)}</p>
      <div className="breakdown">
        <div
          className="donut"
          role="img"
          style={{ '--share': `${share}%` }}
          aria-label={`Principal ${share.toFixed(1)}%, interest ${(100 - share).toFixed(1)}%`}
        >
          <span>
            {(100 - share).toFixed(1)}%<small>interest</small>
          </span>
        </div>
        <dl>
          <div>
            <dt>
              <i className="dot principal" />
              Principal amount
            </dt>
            <dd>{formatCurrency(principal)}</dd>
          </div>
          <div>
            <dt>
              <i className="dot interest" />
              Total interest
            </dt>
            <dd>{formatCurrency(result.interest)}</dd>
          </div>
          <div className="total">
            <dt>Total repayment</dt>
            <dd>{formatCurrency(result.total)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
