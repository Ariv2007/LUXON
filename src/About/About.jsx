import React from "react";

function About() {
  return (
    <div
      style={{
        width: "100%",
        minHeight: "60vh",
        padding: "80px 16px",
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
        background: "linear-gradient(180deg, #0b0f1a, #020617)",
        color: "#ffffff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ maxWidth: "900px", textAlign: "center" }}>
        {/* LOGO */}
        <img
          src="/logo_8k_-_Copy-removebg-preview.png"
          alt="Luxon Logo"
          style={{ height: "64px", marginBottom: "22px" }}
        />

        {/* TITLE */}
        <div
          style={{
            fontSize: "36px",
            fontWeight: 700,
            marginBottom: "22px",
            letterSpacing: "1px",
          }}
        >
          About Luxon
        </div>

        {/* DESCRIPTION */}
        <div
          style={{
            fontSize: "18px",
            color: "#d1d5db",
            lineHeight: "1.9",
            marginBottom: "22px",
          }}
        >
          Luxon is a college-level e-commerce web application created as an
          academic project. The goal of this project is to design and develop a
          modern, user-friendly platform that demonstrates core concepts of
          front-end development and online shopping systems.
        </div>

        <div
          style={{
            fontSize: "16px",
            color: "#9ca3af",
            lineHeight: "1.8",
            marginBottom: "32px",
          }}
        >
          This project focuses on clean UI design, product listing, advertisements,
          and a smooth browsing experience. Luxon is not a commercial platform,
          but a learning-based project developed to improve practical skills in
          web development.
        </div>

        {/* DEVELOPERS */}
        <div
          style={{
            marginTop: "20px",
            fontSize: "15px",
            color: "#cbd5f5",
            letterSpacing: "0.5px",
          }}
        >
          <strong>Project Developed By:</strong> Ajay & Ari
        </div>
      </div>
    </div>
  );
}

export default About;
