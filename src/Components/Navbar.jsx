import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const navBtn = {
    padding: "8px 18px",
    borderRadius: "20px",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    color: "#000",
    textDecoration: "none",
  };

  return (
    <nav
      style={{
        width: "100%",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: "#ffffff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "16px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* LOGO */}
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none" }}>
          <img
            src="/logo_8k_-_Copy-removebg-preview.png"
            alt="Luxon Logo"
            style={{ height: "42px" }}
          />
          <div style={{ fontSize: "22px", fontWeight: 600, color: "#000" }}>
            𝙻𝚞𝚡𝚘𝚗
          </div>
        </Link>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search premium products"
          style={{
            width: "380px",
            padding: "10px 18px",
            borderRadius: "30px",
            border: "1px solid #ccc",
          }}
        />

        {/* BUTTONS */}
        <div style={{ display: "flex", gap: "22px" }}>
          <Link to="/" style={navBtn}>Home</Link>
          <Link to="/login" style={navBtn}>Login</Link>
          <Link to="/cart" style={navBtn}>Cart</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
