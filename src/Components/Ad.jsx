import React, { useState, useEffect } from "react";

function Ad() {
  const [index, setIndex] = useState(0);

  const ads = [
    {
      title: "MacBook Pro 16-inch",
      desc: "Discover luxury products crafted with elegance and modern design.",
      image: "public/mac-removebg-preview.png",
      details: ["M1 Max Chip", "16GB RAM / 1TB SSD", "Retina Display"],
    },
    {
      title: "iPhone 17 Pro Max",
      desc: "Experience next-level innovation with cutting-edge devices.",
      image: "public/iphone-17-pro-17-removebg-preview.png",
      details: ["6.7-inch OLED Display", "Triple Camera System", "iOS 17"],
    },
    {
      title: "Apple Watch Series 7",
      desc: "Limited-time offers on premium electronics and accessories.",
      image: "public/Apple_watch--removebg-preview.png",
      details: ["Largest Always-On Retina Display", "Blood Oxygen Sensor", "GPS + Cellular"],
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ads.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  function handleNext() {
    setIndex((prev) => (prev + 1) % ads.length);
  }

  function handlePrev() {
    setIndex((prev) => (prev - 1 + ads.length) % ads.length);
  }

  return (
    <div
      style={{
        width: "100%",
        boxSizing: "border-box",
        padding: "24px 16px",
        background: "linear-gradient(135deg, #000, #2b2b2b)", // match full page bg
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          height: "500px",
          borderRadius: "20px",
          color: "#fff",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "32px",
          boxSizing: "border-box",
          overflow: "hidden",
        }}
      >
        {/* LEFT CONTENT */}
        <div style={{ maxWidth: "520px" }}>
          <div style={{ fontSize: "36px", fontWeight: 600, marginBottom: "18px" }}>
            {ads[index].title}
          </div>

          <div
            style={{
              fontSize: "16px",
              color: "#ccc",
              lineHeight: "1.8",
              marginBottom: "18px",
            }}
          >
            {ads[index].desc}
          </div>

          {/* PRODUCT DETAILS */}
          <ul style={{ color: "#ddd", marginBottom: "28px", paddingLeft: "20px" }}>
            {ads[index].details.map((item, i) => (
              <li key={i} style={{ marginBottom: "6px", fontSize: "14px" }}>
                {item}
              </li>
            ))}
          </ul>

          <button
            onMouseDown={(e) => e.preventDefault()}
            style={{
              padding: "12px 32px",
              background: "#fff",
              color: "#000",
              border: "none",
              borderRadius: "6px",
              fontSize: "16px",
              fontWeight: 600,
              cursor: "pointer",
              outline: "none",
            }}
          >
            View
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div
          style={{
            position: "relative",
            width: "40%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
          }}
        >
          <img
            src={ads[index].image}
            alt={ads[index].title}
            style={{
              height: "90%",
              width: "100%",
              objectFit: "contain",
              marginLeft: "-10px",
            }}
          />
        </div>

        {/* PREVIOUS BUTTON */}
        <button
          onClick={handlePrev}
          onMouseDown={(e) => e.preventDefault()}
          style={{
            position: "absolute",
            right: "64px",
            bottom: "30px",
            width: "42px",
            height: "36px",
            background: "rgba(255,255,255,0.15)",
            color: "#fff",
            border: "1px solid rgba(255,255,255,0.3)",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "18px",
            outline: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          &lt;
        </button>

        {/* NEXT BUTTON */}
        <button
          onClick={handleNext}
          onMouseDown={(e) => e.preventDefault()}
          style={{
            position: "absolute",
            right: "16px",
            bottom: "30px",
            width: "42px",
            height: "36px",
            background: "rgba(255,255,255,0.15)",
            color: "#fff",
            border: "1px solid rgba(255,255,255,0.3)",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "18px",
            outline: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          &gt;
        </button>
      </div>
    </div>
  );
}

export default Ad;