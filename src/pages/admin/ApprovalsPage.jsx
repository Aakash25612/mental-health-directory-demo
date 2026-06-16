import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { pendingListings } from '../../data/mockData';
import './ApprovalsPage.css';

export default function ApprovalsPage() {
  const [items, setItems] = useState(pendingListings);

  const handleAction = (id, action) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    alert(`Demo: Listing ${action === 'approve' ? 'approved' : 'rejected'}. Approval email would be sent.`);
  };

  return (
    <div>
      <div className="page-header">
        <h1>Listing Approvals</h1>
        <p>Review and approve professional directory submissions</p>
      </div>

      {items.length === 0 ? (
        <div className="empty-state card">
          <p>All caught up — no pending listings to review.</p>
        </div>
      ) : (
        <div className="approval-list">
          {items.map((listing) => (
            <div key={listing.id} className="card approval-card">
              <div className="approval-header">
                <div>
                  <h3>{listing.name}</h3>
                  <p>{listing.title}</p>
                </div>
                <span className="badge badge-warning">Pending</span>
              </div>
              <div className="approval-details">
                <span>{listing.location}</span>
                <span>{listing.format}</span>
                <span>{listing.priceRange}</span>
                <span>{listing.accreditation}</span>
              </div>
              <div className="approval-tags">
                {listing.topics.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
              <div className="approval-meta">
                Submitted {listing.submittedAt} by {listing.trainerEmail}
              </div>
              <div className="approval-actions">
                <button type="button" className="btn btn-primary btn-sm" onClick={() => handleAction(listing.id, 'approve')}>
                  <Check size={16} /> Approve
                </button>
                <button type="button" className="btn btn-danger btn-sm" onClick={() => handleAction(listing.id, 'reject')}>
                  <X size={16} /> Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
