import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import PublicHeader from '../components/PublicHeader';
import ListingCard from '../components/ListingCard';
import { listings, topics, formats, accreditationOptions } from '../data/mockData';
import '../components/PublicHeader.css';
import './DirectoryPage.css';

export default function DirectoryPage() {
  const [search, setSearch] = useState('');
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [location, setLocation] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [format, setFormat] = useState('');
  const [accreditation, setAccreditation] = useState('');
  const [showFilters, setShowFilters] = useState(true);

  const toggleTopic = (topic) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const filtered = useMemo(() => {
    return listings.filter((l) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        l.name.toLowerCase().includes(q) ||
        l.title.toLowerCase().includes(q) ||
        l.topics.some((t) => t.toLowerCase().includes(q));
      const matchesTopics =
        selectedTopics.length === 0 || selectedTopics.some((t) => l.topics.includes(t));
      const matchesLocation =
        !location || l.location.toLowerCase().includes(location.toLowerCase());
      const matchesFormat = !format || l.format === format;
      const matchesAccred = !accreditation || l.accreditation === accreditation;
      const maxPrice = priceMax ? parseInt(priceMax, 10) : null;
      const matchesPrice =
        !maxPrice || parseInt(l.priceRange.replace(/\D/g, ''), 10) <= maxPrice;
      return (
        matchesSearch &&
        matchesTopics &&
        matchesLocation &&
        matchesFormat &&
        matchesAccred &&
        matchesPrice
      );
    });
  }, [search, selectedTopics, location, priceMax, format, accreditation]);

  const clearFilters = () => {
    setSearch('');
    setSelectedTopics([]);
    setLocation('');
    setPriceMax('');
    setFormat('');
    setAccreditation('');
  };

  const hasActiveFilters =
    search || selectedTopics.length || location || priceMax || format || accreditation;

  return (
    <>
      <PublicHeader />
      <section className="hero">
        <div className="container">
          <h1>Find Mental Health Professionals</h1>
          <p>Search our curated directory of licensed therapists, counselors, and specialists.</p>
          <div className="hero-search">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search by name, specialty, or keyword..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </section>

      <div className="container directory-layout">
        <button
          type="button"
          className="filter-toggle btn btn-secondary"
          onClick={() => setShowFilters(!showFilters)}
        >
          <SlidersHorizontal size={18} />
          {showFilters ? 'Hide Filters' : 'Show Filters'}
        </button>

        {showFilters && (
          <aside className="filters card">
            <div className="filters-header">
              <h2>Filters</h2>
              {hasActiveFilters && (
                <button type="button" className="btn btn-ghost btn-sm" onClick={clearFilters}>
                  <X size={14} /> Clear
                </button>
              )}
            </div>

            <div className="filter-section">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                type="text"
                placeholder="City or state"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <div className="filter-section">
              <label htmlFor="price">Max session price ($)</label>
              <input
                id="price"
                type="number"
                placeholder="e.g. 150"
                value={priceMax}
                onChange={(e) => setPriceMax(e.target.value)}
              />
            </div>

            <div className="filter-section">
              <label htmlFor="format">Session format</label>
              <select id="format" value={format} onChange={(e) => setFormat(e.target.value)}>
                <option value="">All formats</option>
                {formats.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>

            <div className="filter-section">
              <label htmlFor="accreditation">Accreditation</label>
              <select
                id="accreditation"
                value={accreditation}
                onChange={(e) => setAccreditation(e.target.value)}
              >
                <option value="">All statuses</option>
                {accreditationOptions.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>

            <div className="filter-section">
              <span className="filter-label">Topics</span>
              <div className="topic-checkboxes">
                {topics.map((topic) => (
                  <label key={topic} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={selectedTopics.includes(topic)}
                      onChange={() => toggleTopic(topic)}
                    />
                    {topic}
                  </label>
                ))}
              </div>
            </div>
          </aside>
        )}

        <section className="results">
          <p className="results-count">
            {filtered.length} professional{filtered.length !== 1 ? 's' : ''} found
          </p>
          <div className="listing-grid">
            {filtered.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="empty-state card">
              <p>No professionals match your filters. Try adjusting your search criteria.</p>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
