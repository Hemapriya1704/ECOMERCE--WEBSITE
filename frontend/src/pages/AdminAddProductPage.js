import { useState } from "react";
import axios from "axios";

function AdminAddProductPage() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/products/add", {
        name,
        price,
        imageUrl,
      });

      if (res.status === 201) {
        alert("✅ Product added successfully!");
        setName("");
        setPrice("");
        setImageUrl("");
      }
    } catch (err) {
      alert("❌ Failed to add product");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Add New Product</h2>
      <form onSubmit={handleAddProduct}>
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        /><br /><br />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        /><br /><br />
        <input
          type="text"
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          required
        /><br /><br />
        <button type="submit">➕ Add Product</button>
      </form>
    </div>
  );
}

export default AdminAddProductPage;