export default function MediaCard({ item, onDelete }) {
  const isImage = item.mimetype.startsWith('image/');
  return (
    <div className="media-card">
      {isImage
        ? <img src={item.url} alt={item.original_name} />
        : <div className="media-icon">📄</div>
      }
      <div className="media-card-info">
        <span className="media-name" title={item.original_name}>
          {item.original_name}
        </span>
        <span className="media-size">{(item.size / 1024).toFixed(1)} KB</span>
      </div>
      <div className="media-card-actions">
        <button
          className="btn btn-sm"
          onClick={() => navigator.clipboard.writeText(item.url)}
        >
          Copy URL
        </button>
        <button className="btn btn-sm btn-danger" onClick={() => onDelete(item.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
