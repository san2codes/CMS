import { useState } from "react";
import axios from "axios";

const ImageBlock = ({ block, onChange }) => {
  const [uploading, setUploading] = useState(false);

  const uploadImage = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      setUploading(true);

      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/v1/upload/image",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      onChange({
        ...block.data,
        url: res.data.data.url,
        public_id: res.data.data.public_id,
      });
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      <input type="file" accept="image/*" onChange={uploadImage} />

      {uploading && <p>Uploading...</p>}

      {block.data.url && (
        <img
          src={block.data.url}
          alt="Preview"
          className="w-64 rounded-lg border"
        />
      )}

      <input
        type="text"
        placeholder="Alt text"
        value={block.data.alt}
        onChange={(e) =>
          onChange({
            ...block.data,
            alt: e.target.value,
          })
        }
        className="w-full border rounded-lg p-2"
      />
    </div>
  );
};

export default ImageBlock;
