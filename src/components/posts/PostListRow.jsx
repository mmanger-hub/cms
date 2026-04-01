import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

export default function PostListRow({ post, onDelete, onPublish, onUnpublish }) {
  return (
    <tr>
      <td>
        <Link to={`/posts/${post.id}/edit`}>{post.title}</Link>
      </td>
      <td><code>{post.slug}</code></td>
      <td><StatusBadge status={post.status} /></td>
      <td>{post.author_name}</td>
      <td>{new Date(post.updated_at).toLocaleDateString()}</td>
      <td className="row-actions">
        <Link to={`/posts/${post.id}/preview`} className="btn btn-sm">Preview</Link>
        {post.status === 'draft'
          ? <button className="btn btn-sm btn-primary" onClick={() => onPublish(post.id)}>Publish</button>
          : <button className="btn btn-sm btn-outline" onClick={() => onUnpublish(post.id)}>Unpublish</button>
        }
        <button className="btn btn-sm btn-danger" onClick={() => onDelete(post.id)}>Delete</button>
      </td>
    </tr>
  );
}
