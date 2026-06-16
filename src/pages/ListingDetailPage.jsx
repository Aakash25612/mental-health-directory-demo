import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Star, BadgeCheck, Globe, DollarSign } from 'lucide-react';
import PublicHeader from '../components/PublicHeader';
import { listings } from '../data/mockData';
import '../components/PublicHeader.css';
import './ListingDetailPage.css';

export default function ListingDetailPage() {
  const { id } = useParams();
  const listing = listings.find((l) => l.id === Number(id));

  if (!listing) {
    return (
      <>
        <PublicHeader />
        <div className="container detail-page">
          <p>Listing not found.</p>
          <Link to="/">Back to directory</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <PublicHeader />
      <div className="container detail-page">
        <Link to="/" className="back-link">
          <ArrowLeft size={18} /> Back to directory
        </Link>

        <div className="detail-grid">
          <div className="detail-main card">
            <div className="detail-header">
              <div className="detail-avatar">{listing.image}</div>
              <div>
                <h1>{listing.name}</h1>
                <p className="detail-title">{listing.title}</p>
                <div className="detail-stats">
                  <span><Star size={16} fill="currentColor" /> {listing.rating} ({listing.reviews} reviews)</span>
                  <span><MapPin size={16} /> {listing.location}</span>
                </div>
              </div>
            </div>

            <section className="detail-section">
              <h2>About</h2>
              <p>{listing.bio}</p>
            </section>

            <section className="detail-section">
              <h2>Specialties</h2>
              <div className="detail-tags">
                {listing.topics.map((topic) => (
                  <span key={topic} className="tag">{topic}</span>
                ))}
              </div>
            </section>
          </div>

          <aside className="detail-sidebar card">
            <h3>Session Details</h3>
            <ul className="detail-info-list">
              <li><Globe size={18} /> <span>Format</span> <strong>{listing.format}</strong></li>
              <li><DollarSign size={18} /> <span>Price range</span> <strong>{listing.priceRange}</strong></li>
              <li><BadgeCheck size={18} /> <span>Accreditation</span> <strong>{listing.accreditation}</strong></li>
              <li><MapPin size={18} /> <span>Location</span> <strong>{listing.location}</strong></li>
            </ul>
            <button type="button" className="btn btn-primary" style={{ width: '100%' }}>
              Contact Professional
            </button>
            <p className="detail-note">Demo only — no account required to browse.</p>
          </aside>
        </div>
      </div>
    </>
  );
}
