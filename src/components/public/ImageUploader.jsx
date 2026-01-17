import React, { useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';

export default function ImageUploader({ productId, onUploaded }) {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files);
    setFiles(selected);
  };

  const handleUpload = async () => {
    if (!files.length) return;
    setUploading(true);

    try {
      for (const file of files) {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('altText', file.name); 
        formData.append('priority', 0);       
        formData.append('isActive', true);     

        const res = await api.post(`/products/${productId}/images`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });

        if (onUploaded) {
          onUploaded(res.data);
        }
      }
      setFiles([]);
    } catch (err) {
      console.error('Error subiendo imágenes:', err);
      toast.error('Error al subir imágenes. Revisa consola.');
    } finally {
      setUploading(false);
    }
  };
  
  return (
    <div className="p-3 border rounded bg-gray-50">
      <label className="block text-sm font-medium mb-2">Subir imágenes</label>
      <input
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileChange}
        className="block w-full text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 
                   file:rounded file:border-0 file:text-sm file:font-semibold
                   file:bg-pink-100 file:text-pink-700 hover:file:bg-pink-200"
      />

      {files.length > 0 && (
        <div className="mt-3">
          <div className="grid grid-cols-3 gap-2">
            {files.map((file, idx) => (
              <div key={idx} className="border rounded overflow-hidden">
                <img
                  src={URL.createObjectURL(file)}
                  alt="preview"
                  className="w-full h-24 object-cover"
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleUpload}
            disabled={uploading}
            className="mt-3 px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600 disabled:opacity-50"
          >
            {uploading ? 'Subiendo...' : 'Subir'}
          </button>
        </div>
      )}
    </div>
  );
}
