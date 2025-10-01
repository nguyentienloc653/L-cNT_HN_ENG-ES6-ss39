import React, { useState, useEffect } from "react";
import axios from "axios";

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
}

const CLOUD_NAME = "dfnpexk8c";
const UPLOAD_PRESET = "LeeAnhs";

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const savedProducts = localStorage.getItem("products");
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const uploadImage = async (): Promise<string | null> => {
    if (!imageFile) return null;

    const formData = new FormData();
    formData.append("file", imageFile);
    formData.append("upload_preset", UPLOAD_PRESET);

    try {
      setLoading(true);
      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        formData
      );
      setLoading(false);
      return response.data.secure_url;
    } catch (error) {
      console.error("Upload error:", error);
      setLoading(false);
      return null;
    }
  };

  const handleAddProduct = async () => {
    if (!name.trim() || !price || !description.trim() || !imageFile) {
      setError(" Vui lòng nhập đầy đủ thông tin sản phẩm!");
      return;
    }
    setError("");

    const imageUrl = await uploadImage();
    if (!imageUrl) {
      setError(" Upload ảnh thất bại!");
      return;
    }

    const newProduct: Product = {
      id: Date.now(),
      name,
      price,
      description,
      imageUrl,
    };

    setProducts([...products, newProduct]);

    setName("");
    setPrice(0);
    setDescription("");
    setImageFile(null);
  };

  const handleDeleteProduct = (id: number) => {
    const updatedProducts = products.filter((p) => p.id !== id);
    setProducts(updatedProducts);
  };

  return (
    <div style={{ maxWidth: "800px", margin: "20px auto" }}>
      <h2>Quản lý sản phẩm</h2>
      <div
        style={{
          border: "1px solid #ccc",
          padding: "20px",
          borderRadius: "8px",
        }}
      >
        {error && <p style={{ color: "red" }}>{error}</p>}

        <input
          type="text"
          placeholder="Tên sản phẩm"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            display: "block",
            marginBottom: "10px",
            width: "100%",
            padding: "8px",
          }}
        />
        <input
          type="number"
          placeholder="Giá sản phẩm"
          value={price || ""}
          onChange={(e) => setPrice(Number(e.target.value))}
          style={{
            display: "block",
            marginBottom: "10px",
            width: "100%",
            padding: "8px",
          }}
        />
        <textarea
          placeholder="Mô tả sản phẩm"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{
            display: "block",
            marginBottom: "10px",
            width: "100%",
            padding: "8px",
          }}
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            setImageFile(e.target.files ? e.target.files[0] : null)
          }
          style={{ display: "block", marginBottom: "10px" }}
        />

        <button onClick={handleAddProduct} style={{ padding: "10px 15px" }}>
          {loading ? "Đang upload..." : "Thêm sản phẩm"}
        </button>
      </div>

      <h3 style={{ marginTop: "20px" }}>Danh sách sản phẩm</h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "10px",
              width: "200px",
              textAlign: "center",
            }}
          >
            <img
              src={product.imageUrl}
              alt={product.name}
              style={{ width: "100%", height: "150px", objectFit: "cover" }}
            />
            <h4>{product.name}</h4>
            <p>{product.price.toLocaleString()} đ</p>
            <p style={{ fontSize: "14px", color: "#555" }}>
              {product.description}
            </p>
            <button
              onClick={() => handleDeleteProduct(product.id)}
              style={{ marginTop: "10px", padding: "5px 10px", color: "red" }}
            >
              Xóa
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
