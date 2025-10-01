import axios from "axios";
import React, { useState } from "react";

export default function Ex01() {
  const [file, setFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string>("");

  // chọn file
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setImageUrl(URL.createObjectURL(e.target.files[0]));
    }
  };

  // upload lên Cloudinary
  const handleUpload = async () => {
    if (!file) {
      alert("Vui lòng chọn ảnh trước!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "LeeAnhs");
    formData.append("folder", "my_uploads");

    try {
      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/dfnpexk8c/image/upload",
        formData
      );
      setImageUrl(res.data.secure_url);
      console.log("Upload thành công:", res.data);
    } catch (err) {
      console.error("Upload lỗi:", err);
    }
  };

  return (
    <div>
      <h2>Upload ảnh lên Cloudinary</h2>
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload</button>

      {imageUrl && (
        <div style={{ marginTop: 20 }}>
          <img
            src={imageUrl}
            alt="Uploaded"
            style={{ maxWidth: "300px", marginTop: "10px" }}
          />
        </div>
      )}
    </div>
  );
}
