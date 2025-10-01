import axios from "axios";
import React, { useState } from "react";

export default function Ex2() {
  const [files, setFiles] = useState<File[]>([]);
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setFiles(selectedFiles);

      const previewUrls = selectedFiles.map((file) =>
        URL.createObjectURL(file)
      );
      setImageUrls(previewUrls);
    }
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      alert("Vui lòng chọn ảnh trước!");
      return;
    }

    setLoading(true);
    const uploadedUrls: string[] = [];

    try {
      for (let file of files) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", "LeeAnhs");
        formData.append("folder", "multi_uploads");

        const res = await axios.post(
          "https://api.cloudinary.com/v1_1/dfnpexk8c/image/upload",
          formData
        );

        uploadedUrls.push(res.data.secure_url);
      }

      setImageUrls(uploadedUrls);
      console.log("Upload thành công:", uploadedUrls);
    } catch (err) {
      console.error("Upload lỗi:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Upload nhiều ảnh lên Cloudinary</h2>
      <input type="file" multiple onChange={handleFileChange} />
      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Đang upload..." : "Upload"}
      </button>

      <div style={{ display: "flex", flexWrap: "wrap", marginTop: 20 }}>
        {imageUrls.map((url, idx) => (
          <img
            key={idx}
            src={url}
            alt={`Uploaded ${idx}`}
            style={{
              width: "150px",
              height: "150px",
              objectFit: "cover",
              margin: "5px",
            }}
          />
        ))}
      </div>
    </div>
  );
}
