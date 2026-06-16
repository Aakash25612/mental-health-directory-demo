import { Link } from 'react-router-dom';
import { MapPin, Star, BadgeCheck } from 'lucide-react';
import './ListingCard.css';

export default function ListingCard({ listing, featured = false }) {
  return (
    <article className={`listing-card card ${featured || listing.featured ? 'featured' : ''}`}>
      {(featured || listing.featured) && <span className="featured-label">Featured</span>}
      <div className="listing-card-header">
        <div className="listing-avatar">{listing.image}</div>
        <div>
          <h3>
            <Link to={`/listing/${listing.id}`}>{listing.name}</Link>
          </h3>
          <p className="listing-title">{listing.title}</p>
        </div>
      </div>
      <div className="listing-meta">
        <span><MapPin size={14} /> {listing.location}</span>
        <span className="listing-rating"><Star size={14} fill="currentColor" /> {listing.rating} ({listing.reviews})</span>
      </div>
      <div className="listing-tags">
        {listing.topics.slice(0, 3).map((topic) => (
          <span key={topic} className="tag">{topic}</span>
        ))}
      </div>
      <div className="listing-footer">
        <span className="listing-format">{listing.format}</span>
        <span className="listing-price">{listing.priceRange}</span>
        {listing.accreditation && (
          <span className="listing-accred"><BadgeCheck size={14} /> {listing.accreditation}</span>
        )}
      </div>
      <Link to={`/listing/${listing.id}`} className="btn btn-primary btn-sm listing-cta">
        View Profile
      </Link>
    </article>
  );
}
