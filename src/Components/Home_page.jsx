import React from "react";
import ProductList from "../product_list/Product";
import Ad from "../Components/Ad";
import ProductPage from "../product/Productpage";
import About from "../About/About";

function HomePage() {
  return (
    <>
      <ProductList/>
      <Ad/>
      <ProductPage/>
      <About/>
    </>
  );
}

export default HomePage;
