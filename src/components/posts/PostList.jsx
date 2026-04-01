import PostListRow from './PostListRow';

export default function PostList({ posts, onDelete, onPublish, onUnpublish }) {
  if (!posts.length) {
    return <p className="empty-state">No posts yet. Create your first post!</p>;
  }
  return (
    <table className="post-table">
      <thead>
        <tr>
          <th>Title</th>
          <th>Slug</th>
          <th>Status</th>
          <th>Author</th>
          <th>Updated</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {posts.map((post) => (
          <PostListRow
            key={post.id}
            post={post}
            onDelete={onDelete}
            onPublish={onPublish}
            onUnpublish={onUnpublish}
          />
        ))}
      </tbody>
    </table>
  );
}
