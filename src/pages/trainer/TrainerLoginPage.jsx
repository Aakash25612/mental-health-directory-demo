import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import './AuthPages.css';

export default function TrainerLoginPage() {
  return (
    <div className="auth-page">
      <div className="auth-card card">
        <Link to="/" className="auth-logo">
          <Leaf size={28} />
          <span>MindConnect</span>
        </Link>
        <h1>Professional Sign In</h1>
        <p className="auth-subtitle">Manage your listings and subscription</p>

        <form onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="you@example.com" defaultValue="sarah.chen@example.com" />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" placeholder="••••••••" />
          </div>
          <Link to="/trainer/dashboard" className="btn btn-primary auth-submit">
            Sign In
          </Link>
        </form>

        <p className="auth-footer">
          Don&apos;t have an account? <Link to="/trainer/signup">Create one</Link>
        </p>
      </div>
    </div>
  );
}
