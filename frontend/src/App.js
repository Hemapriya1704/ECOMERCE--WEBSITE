import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ProductListPage from "./pages/ProductListPage";
import CartPage from "./pages/CartPage";
import OrdersPage from "./pages/OrdersPage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import AdminAddProductPage from "./pages/AdminAddProductPage";
import AdminOrdersPage from "./pages/AdminOrdersPage";
import AdminCustomersPage from "./pages/AdminCustomersPage";
import HomePage from "./pages/HomePage";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const isAdmin = localStorage.getItem("isAdmin") === "true";

  const addToCart = (product) => {
    setCartItems((prevItems) => [...prevItems, product]);
    alert("Your item was added to cart!");
  };

  const removeFromCart = (indexToRemove) => {
    setCartItems((prevItems) => prevItems.filter((_, i) => i !== indexToRemove));
  };

  return (
    <Router>
      <nav style={{ padding: "10px", background: "#eee" }}>
        <Link to="/home" style={{ marginRight: "15px" }}>Home</Link>
        <Link to="/" style={{ marginRight: "15px" }}>Products</Link>
        <Link to="/cart" style={{ marginRight: "15px" }}>Cart ({cartItems.length})</Link>
        <Link to="/orders" style={{ marginRight: "15px" }}>My Orders</Link>
        <Link to="/register" style={{ marginRight: "15px" }}>Register</Link>
        <Link to="/login" style={{ marginRight: "15px" }}>Login</Link>
        <Link to="/admin/login">Admin</Link>
      </nav>

      <Routes>
        {/* User Routes */}
        <Route path="/" element={<ProductListPage addToCart={addToCart} />} />
        <Route path="/cart" element={<CartPage cartItems={cartItems} removeFromCart={removeFromCart} />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/home" element={<HomePage />} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/dashboard" element={isAdmin ? <AdminDashboardPage /> : <AdminLoginPage />} />
        <Route path="/admin/add-product" element={isAdmin ? <AdminAddProductPage /> : <AdminLoginPage />} />
        <Route path="/admin/orders" element={isAdmin ? <AdminOrdersPage /> : <AdminLoginPage />} />
        <Route path="/admin/customers" element={isAdmin ? <AdminCustomersPage /> : <AdminLoginPage />} />
      </Routes>
    </Router>
  );
}

export default App;