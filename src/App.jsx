import React, { useState, useMemo } from "react";

const App = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Laptop",
      price: 1000,
      category: "Electronics",
      inStock: true,
    },
    { id: 2, name: "Chair", price: 200, category: "Furniture", inStock: false },
    {
      id: 3,
      name: "Phone",
      price: 800,
      category: "Electronics",
      inStock: true,
    },
    { id: 4, name: "Desk", price: 500, category: "Furniture", inStock: true },
    {
      id: 5,
      name: "Tablet",
      price: 600,
      category: "Electronics",
      inStock: false,
    },
  ]);
  const [refresh, setRefresh] = useState(0);

  const getFilteredProducts = () => {
    console.log("Filtering products...");
    let result = [...products];

    // First filter: price > 400
    result = result.filter((p) => p.price > 400);

    // Second filter: category is Electronics
    result = result.filter((p) => p.category === "Electronics");

    // Third filter: in stock
    result = result.filter((p) => p.inStock === true);

    return result;
  };
  // add useMemo
  const filteredProducts = useMemo(() => getFilteredProducts(), [products]);

  return (
    <div>
      <h1>Multi-Filter Products</h1>
      <button onClick={() => setRefresh(refresh + 1)}>Refresh</button>
      {filteredProducts.map((product) => (
        <div key={product.id}>
          <p>
            {product.name} - ${product.price}
          </p>
        </div>
      ))}
    </div>
  );
};

export default App;
