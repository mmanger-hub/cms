import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/client';

export default function PostPreviewPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    api.get(`/posts/${id}`).then((res) => setPost(res.data));
  }, [id]);

  if (!post) return <div className="loading">Loading…</div>;

  return (
    <div className="preview-page">
      <div className="page-header">
        <Link to="/posts" className="btn btn-sm btn-outline">← Back</Link>
        <Link to={`/posts/${id}/edit`} className="btn btn-sm">Edit</Link>
      </div>
      <article className="post-preview">
        <h1>{post.title}</h1>
        <p className="post-meta">
          By {post.author_name} · {new Date(post.created_at).toLocaleDateString()}
        </p>
        <div className="post-body" dangerouslySetInnerHTML={{ __html: post.body }} />
      </article>
    </div>
  );
}
