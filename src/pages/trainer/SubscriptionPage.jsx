import { CreditCard, Calendar, AlertCircle, Check } from 'lucide-react';
import { currentTrainer, pricingTiers } from '../../data/mockData';
import './SubscriptionPage.css';

export default function SubscriptionPage() {
  const currentPlan = pricingTiers.find((t) => t.name === currentTrainer.plan);

  return (
    <div>
      <div className="page-header">
        <h1>Subscription</h1>
        <p>Manage your billing and plan via Stripe</p>
      </div>

      <div className="subscription-grid">
        <div className="card subscription-current">
          <div className="subscription-header">
            <h2>Current Plan</h2>
            <span className="badge badge-success">{currentTrainer.status}</span>
          </div>
          <p className="plan-name">{currentTrainer.plan}</p>
          <p className="plan-price">${currentPlan?.price}/month</p>
          <ul className="plan-features">
            {currentPlan?.features.map((f) => (
              <li key={f}><Check size={16} /> {f}</li>
            ))}
          </ul>
          <div className="billing-info">
            <p><CreditCard size={16} /> Card ending in {currentTrainer.cardLast4}</p>
            <p><Calendar size={16} /> Renews on {currentTrainer.renewalDate}</p>
          </div>
          <div className="subscription-actions">
            <button type="button" className="btn btn-secondary">Update Payment Method</button>
            <button type="button" className="btn btn-ghost">Change Plan</button>
          </div>
        </div>

        <div className="card subscription-alerts">
          <h2>Billing Events</h2>
          <p className="demo-note">Automated emails triggered for these events (demo):</p>
          <ul className="billing-events">
            <li><Check size={16} /> Subscription renewal reminder — 7 days before</li>
            <li><AlertCircle size={16} /> Payment failure notification</li>
            <li><Check size={16} /> Listing approval confirmation</li>
            <li><AlertCircle size={16} /> Account status update on payment issues</li>
          </ul>
        </div>
      </div>

      <div className="card upgrade-section">
        <h2>Available Plans</h2>
        <div className="upgrade-cards">
          {pricingTiers.map((tier) => (
            <div key={tier.id} className={`upgrade-card ${tier.name === currentTrainer.plan ? 'current' : ''}`}>
              <h3>{tier.name}</h3>
              <p className="upgrade-price">${tier.price}/mo</p>
              <button
                type="button"
                className="btn btn-sm"
                disabled={tier.name === currentTrainer.plan}
              >
                {tier.name === currentTrainer.plan ? 'Current Plan' : 'Switch Plan'}
              </button>
            </div>
          ))}
        </div>
        <p className="stripe-footer">Stripe Checkout &amp; Customer Portal integration (Phase 1 — backend required)</p>
      </div>
    </div>
  );
}
