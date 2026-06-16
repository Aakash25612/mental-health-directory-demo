import { Link, NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, FileText, CreditCard, LogOut, Leaf } from 'lucide-react';
import './PortalLayout.css';

const trainerNav = [
  { to: '/trainer/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/trainer/listings', label: 'My Listings', icon: FileText },
  { to: '/trainer/subscription', label: 'Subscription', icon: CreditCard },
];

export function TrainerLayout() {
  return (
    <div className="portal-layout">
      <aside className="portal-sidebar">
        <Link to="/" className="portal-logo">
          <Leaf size={22} />
          <span>MindConnect</span>
        </Link>
        <p className="portal-role">Professional Portal</p>
        <nav className="portal-nav">
          {trainerNav.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')}>
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="portal-sidebar-footer">
          <Link to="/" className="portal-nav-link-muted">
            <LogOut size={18} />
            Back to Directory
          </Link>
        </div>
      </aside>
      <main className="portal-main">
        <Outlet />
      </main>
    </div>
  );
}

const adminNav = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/approvals', label: 'Approvals', icon: FileText },
  { to: '/admin/accounts', label: 'Accounts', icon: CreditCard },
  { to: '/admin/tags', label: 'Tag Taxonomy', icon: FileText },
];

export function AdminLayout() {
  return (
    <div className="portal-layout">
      <aside className="portal-sidebar admin-sidebar">
        <Link to="/" className="portal-logo">
          <Leaf size={22} />
          <span>MindConnect</span>
        </Link>
        <p className="portal-role">Admin Portal</p>
        <nav className="portal-nav">
          {adminNav.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive ? 'active' : '')}>
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="portal-sidebar-footer">
          <Link to="/" className="portal-nav-link-muted">
            <LogOut size={18} />
            Back to Directory
          </Link>
        </div>
      </aside>
      <main className="portal-main">
        <Outlet />
      </main>
    </div>
  );
}
