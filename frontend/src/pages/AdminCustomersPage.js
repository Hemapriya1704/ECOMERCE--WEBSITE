import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AdminCustomersPage() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (!isAdmin) {
      navigate("/admin/login");
    }

    axios
      .get("http://localhost:5000/api/admin/customers")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  }, [navigate]);

  return (
    <div>
      <h2>All Customers (Admin View)</h2>
      {users.map((user) => (
        <div
          key={user._id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <p>
            <strong>Name:</strong> {user.name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
        </div>
      ))}
    </div>
  );
}

export default AdminCustomersPage;