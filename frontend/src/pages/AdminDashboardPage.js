import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    marginBottom: "30px",
    fontSize: "28px",
    fontWeight: "bold",
  },
  buttonContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    alignItems: "center",
    justifyContent: "center",
  },
  button: {
    padding: "12px 24px",
    fontSize: "16px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor: "#1890ff",
    color: "white",
    width: "220px",
    transition: "background 0.3s",
  },
};

function AdminDashboardPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (!isAdmin) {
      navigate("/admin/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    navigate("/admin/login");
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Admin Dashboard</h2>
      <div style={styles.buttonContainer}>
        <button
          onClick={() => navigate("/admin/add-product")}
          style={styles.button}
        >
          ➕ Add Product
        </button>
        <button
          onClick={() => navigate("/admin/orders")}
          style={styles.button}
        >
          📦 View Orders
        </button>
        <button
          onClick={() => navigate("/admin/customers")}
          style={styles.button}
        >
          👥 View Customers
        </button>
        <button
          onClick={handleLogout}
          style={{ ...styles.button, backgroundColor: "#ff4d4f" }}
        >
          🔓 Logout
        </button>
      </div>
    </div>
  );
}

export default AdminDashboardPage;