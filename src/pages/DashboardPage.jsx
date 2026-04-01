import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';

export default function DashboardPage() {
  const [stats, setStats] = useState({ total: 0, published: 0, draft: 0, media: 0 });

  useEffect(() => {
    Promise.all([api.get('/posts'), api.get('/media')]).then(([postsRes, mediaRes]) => {
      const posts = postsRes.data;
      setStats({
        total: posts.length,
        published: posts.filter((p) => p.status === 'published').length,
        draft: posts.filter((p) => p.status === 'draft').length,
        media: mediaRes.data.length,
      });
    });
  }, []);

  return (
    <div>
      <div className="page-header">
        <h1>Dashboard</h1>
        <Link to="/posts/new" className="btn btn-primary">New Post</Link>
      </div>
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total Posts</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{stats.published}</span>
          <span className="stat-label">Published</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{stats.draft}</span>
          <span className="stat-label">Drafts</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{stats.media}</span>
          <span className="stat-label">Media Files</span>
        </div>
      </div>
    </div>
  );
}
