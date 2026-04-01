import { useRef } from 'react';

export default function UploadZone({ onUpload, uploading }) {
  const inputRef = useRef(null);

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files.length) onUpload(e.dataTransfer.files);
  };

  const handleChange = (e) => {
    if (e.target.files.length) onUpload(e.target.files);
  };

  return (
    <div
      className="upload-zone"
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      onClick={() => inputRef.current.click()}
    >
      <input ref={inputRef} type="file" multiple hidden onChange={handleChange} />
      {uploading
        ? <span>Uploading…</span>
        : <span>Drop files here or <u>click to browse</u></span>
      }
    </div>
  );
}
