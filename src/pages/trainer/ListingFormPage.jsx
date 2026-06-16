import { Link, useParams } from 'react-router-dom';
import { topics, formats, accreditationOptions } from '../../data/mockData';
import './ListingFormPage.css';

export default function ListingFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);

  return (
    <div>
      <div className="page-header">
        <h1>{isEdit ? 'Edit Listing' : 'Submit New Listing'}</h1>
        <p>{isEdit ? 'Update your directory profile details' : 'Your listing will be reviewed by our team before going live'}</p>
      </div>

      <form className="card listing-form" onSubmit={(e) => e.preventDefault()}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="displayName">Display name</label>
            <input id="displayName" type="text" defaultValue={isEdit ? 'Dr. Sarah Chen, LMFT' : ''} placeholder="Dr. Jane Smith, LCSW" />
          </div>
          <div className="form-group">
            <label htmlFor="title">Professional title</label>
            <input id="title" type="text" defaultValue={isEdit ? 'Licensed Marriage & Family Therapist' : ''} placeholder="Licensed Clinical Social Worker" />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="bio">Bio</label>
          <textarea id="bio" defaultValue={isEdit ? 'Specializing in evidence-based approaches for anxiety, relationship challenges, and trauma recovery.' : ''} placeholder="Describe your approach, experience, and who you help..." />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="listingLocation">Location</label>
            <input id="listingLocation" type="text" defaultValue={isEdit ? 'San Francisco, CA' : ''} placeholder="City, State" />
          </div>
          <div className="form-group">
            <label htmlFor="priceRange">Price range</label>
            <input id="priceRange" type="text" defaultValue={isEdit ? '$120–$180' : ''} placeholder="$100–$150" />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="listingFormat">Session format</label>
            <select id="listingFormat" defaultValue={isEdit ? 'Hybrid' : ''}>
              <option value="">Select format</option>
              {formats.map((f) => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="listingAccred">Accreditation status</label>
            <select id="listingAccred" defaultValue={isEdit ? 'Licensed' : ''}>
              <option value="">Select status</option>
              {accreditationOptions.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="listingTopics">Topics (comma-separated)</label>
          <input id="listingTopics" type="text" defaultValue={isEdit ? 'Anxiety, Couples Therapy, Trauma & PTSD' : ''} placeholder="Anxiety, Depression, Couples Therapy" />
          <span className="form-hint">Available: {topics.join(', ')}</span>
        </div>

        <div className="form-actions">
          <Link to="/trainer/listings" className="btn btn-secondary">Cancel</Link>
          <button type="submit" className="btn btn-primary">
            {isEdit ? 'Save Changes' : 'Submit for Review'}
          </button>
        </div>
      </form>
    </div>
  );
}
