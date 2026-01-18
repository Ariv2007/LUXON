import React from "react";

function MobilePage() {
  const card = {
    width: "100%",
    minHeight: "460px",
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: "16px",
    padding: "20px",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    textAlign: "left",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    transition: "all 0.4s ease",
    outline: "none",
  };

  const hoverIn = (e) => {
    e.currentTarget.style.transform = "translateY(-6px)";
    e.currentTarget.style.boxShadow = "0 18px 40px rgba(0,0,0,0.15)";
  };

  const hoverOut = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.08)";
  };

  const rating = {
    fontSize: "13px",
    fontWeight: 700,
    color: "#92400e",
    background: "#fef3c7",
    padding: "4px 8px",
    borderRadius: "6px",
    width: "fit-content",
    margin: "8px 0",
  };

  const discount = {
    fontSize: "13px",
    fontWeight: 700,
    color: "#166534",
    background: "#dcfce7",
    padding: "4px 8px",
    borderRadius: "6px",
    marginLeft: "12px",
  };

  const oldPrice = {
    fontSize: "14px",
    color: "#9ca3af",
    textDecoration: "line-through",
    marginLeft: "8px",
  };

  return (
    <div style={{ padding: "50px 20px", background: "#f7f7f7" }}>
      <h2 style={{ fontSize: "28px", marginBottom: "30px" }}>Mobiles</h2>

      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "28px",
        }}
      >
        {/* PRODUCT 1 */}
        <button style={card} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
          <img src="public/iphone_17_pro_max.png" alt="iPhone 17 Pro Max" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
          <div style={{ fontSize: "20px", fontWeight: 700 }}>iPhone 17 Pro Max</div>
          <div style={rating}>4.8 ★</div>
          <div style={{ fontSize: "14px", color: "#555" }}>
            A17 Bionic chip, OLED display, triple camera system.
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
            <div style={{ fontSize: "18px", fontWeight: 700, color: "#92400e" }}>₹1,29,900</div>
            <div style={oldPrice}>₹1,44,900</div>
            <div style={discount}>10% OFF</div>
          </div>
        </button>

        {/* PRODUCT 2 */}
        <button style={card} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
          <img src="public/samsung_s24_ultra.png" alt="Samsung S24 Ultra" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
          <div style={{ fontSize: "20px", fontWeight: 700 }}>Samsung Galaxy S24 Ultra</div>
          <div style={rating}>4.7 ★</div>
          <div style={{ fontSize: "14px", color: "#555" }}>
            200MP camera, Snapdragon processor, 120Hz display.
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
            <div style={{ fontSize: "18px", fontWeight: 700, color: "#92400e" }}>₹1,19,999</div>
            <div style={oldPrice}>₹1,34,999</div>
            <div style={discount}>11% OFF</div>
          </div>
        </button>

        {/* PRODUCT 3 */}
        <button style={card} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
          <img src="public/iphone_16.png" alt="iPhone 16" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
          <div style={{ fontSize: "20px", fontWeight: 700 }}>iPhone 16</div>
          <div style={rating}>4.6 ★</div>
          <div style={{ fontSize: "14px", color: "#555" }}>
            OLED display, powerful performance, premium design.
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
            <div style={{ fontSize: "18px", fontWeight: 700, color: "#92400e" }}>₹89,900</div>
            <div style={oldPrice}>₹99,900</div>
            <div style={discount}>10% OFF</div>
          </div>
        </button>

        {/* PRODUCT 4 */}
        <button style={card} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
          <img src="public/samsung_a55.png" alt="Samsung A55" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
          <div style={{ fontSize: "20px", fontWeight: 700 }}>Samsung Galaxy A55</div>
          <div style={rating}>4.5 ★</div>
          <div style={{ fontSize: "14px", color: "#555" }}>
            Super AMOLED display, 64MP camera, long battery life.
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
            <div style={{ fontSize: "18px", fontWeight: 700, color: "#92400e" }}>₹39,999</div>
            <div style={oldPrice}>₹44,999</div>
            <div style={discount}>11% OFF</div>
          </div>
        </button>
      </div>
    </div>
  );
}

export default MobilePage;