import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/client';
import RichEditor from '../components/editor/RichEditor';
import { toSlug } from '../utils/slug';

export default function PostEditorPage() {
  const { id } = useParams();
  const isNew = !id || id === 'new';
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [body, setBody] = useState('');
  const [status, setStatus] = useState('draft');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);

  useEffect(() => {
    if (!isNew) {
      api.get(`/posts/${id}`).then((res) => {
        setTitle(res.data.title);
        setSlug(res.data.slug);
        setBody(res.data.body);
        setStatus(res.data.status);
        setSlugTouched(true);
      });
    }
  }, [id, isNew]);

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
    if (!slugTouched) setSlug(toSlug(e.target.value));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      if (isNew) {
        const res = await api.post('/posts', { title, slug, body, status });
        navigate(`/posts/${res.data.id}/edit`);
      } else {
        await api.put(`/posts/${id}`, { title, slug, body, status });
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="editor-page">
      <form onSubmit={handleSave}>
        <div className="page-header">
          <h1>{isNew ? 'New Post' : 'Edit Post'}</h1>
          <div className="header-actions">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="status-select"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving…' : 'Save'}
            </button>
          </div>
        </div>
        {error && <div className="alert alert-error">{error}</div>}
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            value={title}
            onChange={handleTitleChange}
            placeholder="Post title"
            required
          />
        </div>
        <div className="form-group">
          <label>Slug</label>
          <input
            type="text"
            value={slug}
            onChange={(e) => { setSlug(e.target.value); setSlugTouched(true); }}
            placeholder="post-slug"
            required
          />
        </div>
        <div className="form-group">
          <label>Content</label>
          <RichEditor content={body} onChange={setBody} />
        </div>
      </form>
    </div>
  );
}
