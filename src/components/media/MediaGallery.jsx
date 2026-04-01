import MediaCard from './MediaCard';

export default function MediaGallery({ items, onDelete }) {
  if (!items.length) {
    return <p className="empty-state">No media uploaded yet.</p>;
  }
  return (
    <div className="media-gallery">
      {items.map((item) => (
        <MediaCard key={item.id} item={item} onDelete={onDelete} />
      ))}
    </div>
  );
}
