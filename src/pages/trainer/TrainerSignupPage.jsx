import { Link } from 'react-router-dom';
import { Leaf, Check } from 'lucide-react';
import { pricingTiers } from '../../data/mockData';
import './AuthPages.css';
import './TrainerSignupPage.css';

export default function TrainerSignupPage() {
  return (
    <div className="auth-page signup-page">
      <div className="signup-container">
        <div className="auth-card card signup-form-card">
          <Link to="/" className="auth-logo">
            <Leaf size={28} />
            <span>MindConnect</span>
          </Link>
          <h1>Join as a Professional</h1>
          <p className="auth-subtitle">Create your account and start listing your services</p>

          <form onSubmit={(e) => e.preventDefault()}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">First name</label>
                <input id="firstName" type="text" placeholder="Sarah" />
              </div>
              <div className="form-group">
                <label htmlFor="lastName">Last name</label>
                <input id="lastName" type="text" placeholder="Chen" />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="signupEmail">Email</label>
              <input id="signupEmail" type="email" placeholder="you@example.com" />
            </div>
            <div className="form-group">
              <label htmlFor="signupPassword">Password</label>
              <input id="signupPassword" type="password" placeholder="Min. 8 characters" />
            </div>
            <div className="form-group">
              <label htmlFor="credentials">Professional credentials</label>
              <input id="credentials" type="text" placeholder="e.g. LMFT, LCSW, PhD" />
            </div>
            <Link to="/trainer/dashboard" className="btn btn-primary auth-submit">
              Create Account
            </Link>
          </form>

          <p className="auth-footer">
            Already have an account? <Link to="/trainer/login">Sign in</Link>
          </p>
        </div>

        <div className="pricing-cards">
          <h2>Choose your plan</h2>
          {pricingTiers.map((tier) => (
            <div key={tier.id} className={`pricing-card card ${tier.id === 'professional' ? 'highlighted' : ''}`}>
              {tier.id === 'professional' && <span className="popular-badge">Most Popular</span>}
              <h3>{tier.name}</h3>
              <p className="pricing-amount">
                <span>${tier.price}</span>/month
              </p>
              <ul>
                {tier.features.map((f) => (
                  <li key={f}><Check size={16} /> {f}</li>
                ))}
              </ul>
            </div>
          ))}
          <p className="stripe-note">Billing powered by Stripe (demo UI only)</p>
        </div>
      </div>
    </div>
  );
}
