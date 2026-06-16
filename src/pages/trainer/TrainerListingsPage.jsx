import { Link } from 'react-router-dom';
import { Plus, Pencil, Eye } from 'lucide-react';
import { trainerListings } from '../../data/mockData';
import './TrainerListingsPage.css';

const statusBadge = {
  live: 'badge-success',
  draft: 'badge-neutral',
  pending: 'badge-warning',
};

export default function TrainerListingsPage() {
  return (
    <div>
      <div className="page-header listings-header">
        <div>
          <h1>My Listings</h1>
          <p>Create and manage your directory profiles</p>
        </div>
        <Link to="/trainer/listings/new" className="btn btn-primary">
          <Plus size={18} /> New Listing
        </Link>
      </div>

      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Listing</th>
              <th>Location</th>
              <th>Format</th>
              <th>Status</th>
              <th>Views</th>
              <th>Inquiries</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {trainerListings.map((listing) => (
              <tr key={listing.id}>
                <td>
                  <strong>{listing.name}</strong>
                  <div className="listing-topics-inline">
                    {listing.topics.join(', ')}
                  </div>
                </td>
                <td>{listing.location}</td>
                <td>{listing.format}</td>
                <td>
                  <span className={`badge ${statusBadge[listing.status] || 'badge-neutral'}`}>
                    {listing.status}
                  </span>
                </td>
                <td>{listing.views}</td>
                <td>{listing.inquiries}</td>
                <td>
                  <div className="table-actions">
                    <Link to={`/trainer/listings/${listing.id}/edit`} className="btn btn-ghost btn-sm">
                      <Pencil size={14} /> Edit
                    </Link>
                    {listing.status === 'live' && (
                      <Link to={`/listing/${listing.id === 201 ? 1 : listing.id}`} className="btn btn-ghost btn-sm">
                        <Eye size={14} /> View
                      </Link>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
