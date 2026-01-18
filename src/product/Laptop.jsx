import React from "react";

function LaptopPage() {
  const buttonStyle = {
    width: "100%",
    minHeight: "460px",
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "16px",
    padding: "20px",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    textAlign: "left",
    boxShadow: "0 10px 25px rgba(15,23,42,0.08)",
    transition: "all 0.6s ease",
    outline: "none",
  };

  const hoverIn = (e) => {
    e.currentTarget.style.transform = "translateY(-6px)";
    e.currentTarget.style.boxShadow = "0 22px 40px rgba(15,23,42,0.18)";
  };

  const hoverOut = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "0 10px 25px rgba(15,23,42,0.08)";
  };

  const ratingBox = {
    fontSize: "13px",
    fontWeight: 700,
    color: "#1e40af",
    background: "#e0e7ff",
    padding: "4px 8px",
    borderRadius: "6px",
    width: "fit-content",
    margin: "8px 0",
  };

  const discountBox = {
    fontSize: "13px",
    fontWeight: 700,
    color: "#065f46",
    background: "#d1fae5",
    padding: "4px 8px",
    borderRadius: "6px",
    marginLeft: "12px",
  };

  const oldPrice = {
    fontSize: "14px",
    color: "#94a3b8",
    textDecoration: "line-through",
    marginLeft: "8px",
  };

  const sectionTitle = {
    fontSize: "28px",
    fontWeight: 800,
    marginBottom: "24px",
    color: "#0f172a",
  };

  const laptopData = [
    {
      img: "public/asus_rog_strix.png",
      alt: "Asus ROG Strix",
      name: "Asus ROG Strix G16",
      rating: "4.8",
      specs: "Intel i9, RTX 4080, 32GB RAM, 1TB SSD",
      price: "₹2,49,999",
      oldPrice: "₹2,79,999",
      discount: "11% OFF",
    },
    {
      img: "public/asus_zenbook_14.png",
      alt: "Asus ZenBook 14",
      name: "Asus ZenBook 14 OLED",
      rating: "4.7",
      specs: "Intel i7, 16GB RAM, 512GB SSD",
      price: "₹1,29,999",
      oldPrice: "₹1,49,999",
      discount: "13% OFF",
    },
    {
      img: "public/lenovo_legion_7.png",
      alt: "Lenovo Legion 7",
      name: "Lenovo Legion 7",
      rating: "4.8",
      specs: "Ryzen 9, RTX 4070, 32GB RAM",
      price: "₹2,19,999",
      oldPrice: "₹2,49,999",
      discount: "12% OFF",
    },
    {
      img: "public/lenovo_thinkpad_x1.png",
      alt: "ThinkPad X1",
      name: "ThinkPad X1 Carbon",
      rating: "4.7",
      specs: "Intel i7, 16GB RAM, 1TB SSD",
      price: "₹1,49,999",
      oldPrice: "₹1,69,999",
      discount: "12% OFF",
    },
  ];

  const LaptopCard = ({ laptop }) => (
    <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
      <img
        src={laptop.img}
        alt={laptop.alt}
        style={{ width: "100%", height: "200px", objectFit: "contain" }}
      />
      <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>
        {laptop.name}
      </div>
      <div style={ratingBox}>{laptop.rating}</div>
      <div style={{ fontSize: "14px", color: "#475569" }}>{laptop.specs}</div>
      <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
        <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>
          {laptop.price}
        </div>
        <div style={oldPrice}>{laptop.oldPrice}</div>
        <div style={discountBox}>{laptop.discount}</div>
      </div>
    </button>
  );

  const LaptopSection = ({ title, laptops }) => (
    <div style={{ maxWidth: "1400px", margin: "0 auto 60px" }}>
      <div style={sectionTitle}>{title}</div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))",
          gap: "28px",
        }}
      >
        {laptops.map((laptop, index) => (
          <LaptopCard key={index} laptop={laptop} />
        ))}
      </div>
    </div>
  );

  return (
    <div
      style={{
        padding: "50px 20px",
        background: "#f1f5f9",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <LaptopSection title="Asus Laptops" laptops={laptopData.slice(0, 2)} />
      <LaptopSection title="Lenovo Laptops" laptops={laptopData.slice(2, 4)} />
    </div>
  );
}

export default LaptopPage;
