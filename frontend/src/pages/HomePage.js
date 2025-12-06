import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Welcome to Hema's E-commerce Site 🛍️</h1>
      <p style={styles.subtext}>Choose your role to continue:</p>
      <div style={styles.buttonGroup}>
        <button onClick={() => navigate("/register")} style={styles.button}>
          👤 Register
        </button>
        <button onClick={() => navigate("/login")} style={styles.button}>
          🔐 Customer Login
        </button>
        <button onClick={() => navigate("/admin/login")} style={styles.adminButton}>
          🛠️ Admin Login
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    padding: "50px",
    background: "linear-gradient(to right, #e0f7fa, #fce4ec)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Arial, sans-serif",
  },
  heading: {
    fontSize: "32px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#333",
  },
  subtext: {
    fontSize: "18px",
    marginBottom: "30px",
    color: "#555",
  },
  buttonGroup: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
  },
  button: {
    padding: "12px 24px",
    fontSize: "16px",
    backgroundColor: "#4caf50",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  adminButton: {
    padding: "12px 24px",
    fontSize: "16px",
    backgroundColor: "#1976d2",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default HomePage;