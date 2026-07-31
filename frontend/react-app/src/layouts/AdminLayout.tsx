import { ReactNode } from "react";
import { Link } from "react-router-dom";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: "flex", height: "100vh", background: "#f5f6fa" }}>
      
      {/* Sidebar */}
      <div
        style={{
          width: "250px",
          background: "#2c3e50",
          color: "white",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "15px",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>Admin Panel</h2>

        <Link to="/admin" style={linkStyle}>Products</Link>
        <Link to="/admin/orders" style={linkStyle}>Orders</Link>
        <Link to="/admin/users" style={linkStyle}>Users</Link>
        <Link to="/admin/analytics" style={linkStyle}>Analytics</Link>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "20px" }}>
        
        {/* Top Navbar */}
        <div
          style={{
            background: "white",
            padding: "15px",
            borderRadius: "10px",
            marginBottom: "20px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ margin: 0 }}>Dashboard</h3>
        </div>

        {/* Page Content */}
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            height: "calc(100% - 100px)",
            overflowY: "auto",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "18px",
  padding: "10px",
  borderRadius: "5px",
  background: "#34495e",
};
