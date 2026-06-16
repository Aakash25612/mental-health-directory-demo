import { Link, useLocation } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import './PublicHeader.css';

export default function PublicHeader() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className="public-header">
      <div className="container public-header-inner">
        <Link to="/" className="logo">
          <Leaf size={24} />
          <span>MindConnect</span>
        </Link>
        <nav className="public-nav">
          <Link to="/" className={isHome ? 'active' : ''}>
            Find Professionals
          </Link>
          <Link to="/trainer/login">For Professionals</Link>
          <Link to="/admin" className="btn btn-secondary btn-sm">
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
