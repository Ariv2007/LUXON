import React from "react";

function ProductPage() {
  const buttonStyle = {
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
    transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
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

  const ratingBox = {
    fontSize: "13px",
    fontWeight: 700,
    color: "#92400e",
    background: "#fef3c7",
    padding: "4px 8px",
    borderRadius: "6px",
    width: "fit-content",
    margin: "8px 0",
  };

  const discountBox = {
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
        <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
          <img
            src="public/iphone-17-pro-17-removebg-preview.png"
            alt="iPhone 17 Pro Max"
            style={{ width: "100%", height: "200px", objectFit: "contain" }}
          />
          <div style={{ fontSize: "20px", fontWeight: 700 }}>
            iPhone 17 Pro Max
          </div>
          <div style={ratingBox}>4.8</div>
          <div style={{ fontSize: "14px", color: "#555" }}>
            A17 Bionic chip, OLED display, advanced triple-camera system.
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
            <div style={{ fontSize: "18px", fontWeight: 700, color: "#92400e" }}>
              ₹1,29,900
            </div>
            <div style={oldPrice}>₹1,44,900</div>
            <div style={discountBox}>10% OFF</div>
          </div>
        </button>

        {/* PRODUCT 2 */}
        <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
          <img
            src="public/mac-removebg-preview.png"
            alt="MacBook Pro"
            style={{ width: "100%", height: "200px", objectFit: "contain" }}
          />
          <div style={{ fontSize: "20px", fontWeight: 700 }}>
            MacBook Pro 16-inch
          </div>
          <div style={ratingBox}>4.7</div>
          <div style={{ fontSize: "14px", color: "#555" }}>
            M1 Max performance with Retina display and long battery life.
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
            <div style={{ fontSize: "18px", fontWeight: 700, color: "#92400e" }}>
              ₹2,39,900
            </div>
            <div style={oldPrice}>₹2,79,900</div>
            <div style={discountBox}>15% OFF</div>
          </div>
        </button>

        {/* PRODUCT 3 */}
        <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
          <img
            src="public/Apple_watch--removebg-preview.png"
            alt="Apple Watch"
            style={{ width: "100%", height: "200px", objectFit: "contain" }}
          />
          <div style={{ fontSize: "20px", fontWeight: 700 }}>
            Apple Watch Series 7
          </div>
          <div style={ratingBox}>4.6</div>
          <div style={{ fontSize: "14px", color: "#555" }}>
            Always-on Retina display with advanced health tracking.
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
            <div style={{ fontSize: "18px", fontWeight: 700, color: "#92400e" }}>
              ₹59,900
            </div>
            <div style={oldPrice}>₹62,900</div>
            <div style={discountBox}>5% OFF</div>
          </div>
        </button>

        {/* PRODUCT 4 */}
        <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
          <img
            src="public/headset-removebg-preview.png"
            alt="AirPods Max"
            style={{ width: "100%", height: "200px", objectFit: "contain" }}
          />
          <div style={{ fontSize: "20px", fontWeight: 700 }}>
            AirPods Max
          </div>
          <div style={ratingBox}>4.5</div>
          <div style={{ fontSize: "14px", color: "#555" }}>
            Premium headphones with spatial audio & noise cancellation.
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
            <div style={{ fontSize: "18px", fontWeight: 700, color: "#92400e" }}>
              ₹59,900
            </div>
            <div style={oldPrice}>₹64,900</div>
            <div style={discountBox}>8% OFF</div>
          </div>
        </button>
      </div>
    </div>
  );
}

export default ProductPage;
