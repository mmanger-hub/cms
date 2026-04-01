import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import PostList from '../components/posts/PostList';

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [filter, setFilter] = useState('');

  const load = (status) =>
    api.get('/posts', { params: status ? { status } : {} }).then((res) => setPosts(res.data));

  useEffect(() => { load(filter); }, [filter]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    await api.delete(`/posts/${id}`);
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  const handlePublish = async (id) => {
    const res = await api.patch(`/posts/${id}/publish`);
    setPosts((prev) => prev.map((p) => (p.id === id ? res.data : p)));
  };

  const handleUnpublish = async (id) => {
    const res = await api.patch(`/posts/${id}/unpublish`);
    setPosts((prev) => prev.map((p) => (p.id === id ? res.data : p)));
  };

  return (
    <div>
      <div className="page-header">
        <h1>Posts</h1>
        <div className="header-actions">
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">All</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
          <Link to="/posts/new" className="btn btn-primary">New Post</Link>
        </div>
      </div>
      <PostList
        posts={posts}
        onDelete={handleDelete}
        onPublish={handlePublish}
        onUnpublish={handleUnpublish}
      />
    </div>
  );
}
