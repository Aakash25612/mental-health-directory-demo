import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { tagTaxonomy } from '../../data/mockData';
import './TagsPage.css';

export default function TagsPage() {
  const [tags, setTags] = useState(tagTaxonomy);
  const [newTag, setNewTag] = useState('');
  const [newCategory, setNewCategory] = useState('Topic');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newTag.trim()) return;
    setTags([...tags, { id: Date.now(), name: newTag.trim(), category: newCategory, count: 0 }]);
    setNewTag('');
  };

  const handleDelete = (id) => {
    setTags(tags.filter((t) => t.id !== id));
  };

  const categories = ['Topic', 'Format', 'Accreditation'];

  return (
    <div>
      <div className="page-header">
        <h1>Tag Taxonomy</h1>
        <p>Manage directory filter tags and categories</p>
      </div>

      <form className="card tag-form" onSubmit={handleAdd}>
        <h2>Add New Tag</h2>
        <div className="tag-form-row">
          <input
            type="text"
            placeholder="Tag name"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
          />
          <select value={newCategory} onChange={(e) => setNewCategory(e.target.value)}>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <button type="submit" className="btn btn-primary">
            <Plus size={16} /> Add Tag
          </button>
        </div>
      </form>

      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Tag Name</th>
              <th>Category</th>
              <th>Usage Count</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tags.map((tag) => (
              <tr key={tag.id}>
                <td><strong>{tag.name}</strong></td>
                <td><span className="badge badge-neutral">{tag.category}</span></td>
                <td>{tag.count} listings</td>
                <td>
                  <button type="button" className="btn btn-ghost btn-sm"><Pencil size={14} /></button>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => handleDelete(tag.id)}>
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
