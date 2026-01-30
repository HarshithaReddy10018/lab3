
import React, { useState, useEffect } from "react";
import { fetchTracker } from "./fetchTracker";
import ProductList from "./ProductList";
import Skeleton from "./Skeleton";

const ProductContainer = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    async function fetchProducts() {
      try {
        const response = await fetch("https://dummyjson.com/products");

        response
          .json()
          .then((data) => {
            setProducts(data.products);
            setLoading(false);

            const meta = fetchTracker();
            console.log("Fetch Info:", meta);
          });
      } catch (error) {
        console.error("API Error:", error);
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return (
    <div>
      <h2>Product Listing</h2>
      {loading ? <Skeleton /> : <ProductList products={products} />}
    </div>
  );
};

export default ProductContainer;
