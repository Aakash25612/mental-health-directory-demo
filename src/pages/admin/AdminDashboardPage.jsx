import { Link } from 'react-router-dom';
import { accounts, pendingListings, listings } from '../../data/mockData';
import './AdminDashboardPage.css';

export default function AdminDashboardPage() {
  const activeAccounts = accounts.filter((a) => a.status === 'active').length;
  const pastDue = accounts.filter((a) => a.status === 'past_due').length;

  return (
    <div>
      <div className="page-header">
        <h1>Admin Overview</h1>
        <p>Directory management and approval workflow</p>
      </div>

      <div className="stat-grid">
        <div className="stat-card card">
          <div className="stat-value">{listings.length}</div>
          <div className="stat-label">Live listings</div>
        </div>
        <div className="stat-card card">
          <div className="stat-value">{pendingListings.length}</div>
          <div className="stat-label">Pending approvals</div>
        </div>
        <div className="stat-card card">
          <div className="stat-value">{activeAccounts}</div>
          <div className="stat-label">Active subscribers</div>
        </div>
        <div className="stat-card card">
          <div className="stat-value">{pastDue}</div>
          <div className="stat-label">Past due accounts</div>
        </div>
      </div>

      <div className="admin-quick-links">
        <Link to="/admin/approvals" className="card quick-link">
          <h3>Review Listings</h3>
          <p>{pendingListings.length} submissions awaiting approval</p>
        </Link>
        <Link to="/admin/accounts" className="card quick-link">
          <h3>Manage Accounts</h3>
          <p>{accounts.length} professional accounts</p>
        </Link>
        <Link to="/admin/tags" className="card quick-link">
          <h3>Tag Taxonomy</h3>
          <p>Topics, formats, and accreditation tags</p>
        </Link>
      </div>
    </div>
  );
}
