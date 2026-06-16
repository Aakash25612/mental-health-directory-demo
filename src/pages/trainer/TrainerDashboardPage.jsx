import { Link } from 'react-router-dom';
import { Eye, MessageSquare, Plus, TrendingUp } from 'lucide-react';
import { currentTrainer, trainerListings } from '../../data/mockData';
import './TrainerDashboardPage.css';

export default function TrainerDashboardPage() {
  const liveListings = trainerListings.filter((l) => l.status === 'live');
  const totalViews = trainerListings.reduce((sum, l) => sum + l.views, 0);
  const totalInquiries = trainerListings.reduce((sum, l) => sum + l.inquiries, 0);

  return (
    <div>
      <div className="page-header">
        <h1>Welcome back, {currentTrainer.name.split(' ')[1] ? currentTrainer.name.split(',')[0] : currentTrainer.name}</h1>
        <p>Manage your directory presence and track performance</p>
      </div>

      <div className="stat-grid">
        <div className="stat-card card">
          <div className="stat-value">{liveListings.length}</div>
          <div className="stat-label">Live listings</div>
        </div>
        <div className="stat-card card">
          <div className="stat-value">{totalViews}</div>
          <div className="stat-label">Profile views (30d)</div>
        </div>
        <div className="stat-card card">
          <div className="stat-value">{totalInquiries}</div>
          <div className="stat-label">Inquiries (30d)</div>
        </div>
        <div className="stat-card card">
          <span className="badge badge-success">{currentTrainer.status}</span>
          <div className="stat-label" style={{ marginTop: '0.5rem' }}>{currentTrainer.plan} plan</div>
        </div>
      </div>

      <div className="dashboard-actions">
        <Link to="/trainer/listings/new" className="btn btn-primary">
          <Plus size={18} /> New Listing
        </Link>
        <Link to="/trainer/subscription" className="btn btn-secondary">
          Manage Subscription
        </Link>
      </div>

      <div className="card" style={{ padding: '1.5rem' }}>
        <h2 style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', marginBottom: '1rem' }}>Recent Activity</h2>
        <ul className="activity-list">
          <li><Eye size={16} /> Your profile received 12 views yesterday <TrendingUp size={14} /></li>
          <li><MessageSquare size={16} /> 2 new inquiry messages this week</li>
          <li><span className="badge badge-success">Approved</span> &quot;Couples Workshop Series&quot; is pending review</li>
        </ul>
      </div>
    </div>
  );
}
