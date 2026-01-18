import React from "react";
import Navbar from "./Components/Navbar";
import ProductList from "./product_list/Product";
import Ad from "./Components/Ad";
import ProductPage from "./product/Productpage";
import About from "./About/About";
import MobilePage from "./product/Mobile Page";
import LaptopPage from "./product/Laptop";

function App() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        margin: 0,
        padding: 0,
        background: "linear-gradient(180deg, #f7f7f7, #ffffff)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <Navbar />
      <ProductList/>
      <Ad/>
      <ProductPage/>
      <About/>
      
    </div>
  );
}

export default App;
