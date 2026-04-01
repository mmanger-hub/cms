import { useState, useEffect } from 'react';
import api from '../api/client';
import MediaGallery from '../components/media/MediaGallery';
import UploadZone from '../components/media/UploadZone';

export default function MediaPage() {
  const [items, setItems] = useState([]);
  const [uploading, setUploading] = useState(false);

  const load = () => api.get('/media').then((res) => setItems(res.data));

  useEffect(() => { load(); }, []);

  const handleUpload = async (files) => {
    setUploading(true);
    try {
      const formData = new FormData();
      Array.from(files).forEach((f) => formData.append('files', f));
      await api.post('/media', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      await load();
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this file?')) return;
    await api.delete(`/media/${id}`);
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <div>
      <div className="page-header">
        <h1>Media</h1>
      </div>
      <UploadZone onUpload={handleUpload} uploading={uploading} />
      <MediaGallery items={items} onDelete={handleDelete} />
    </div>
  );
}
