import React, { useState } from "react";
import { Header } from "./components/Header";
import { ProductList } from "./components/ProductList";
import { Cart } from "./components/Cart"; // Ensure import matches file component name

function App() {
  const [allProducts, setAllProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [countProducts, setCountProducts] = useState(0);

  const onAddProduct = (product) => {
    if (allProducts.find((item) => item.id === product.id)) {
      const products = allProducts.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setTotal(total + product.price * 1); // Add single unit price
      setCountProducts(countProducts + 1);
      return setAllProducts([...products]);
    }

    setTotal(total + product.price * 1);
    setCountProducts(countProducts + 1);
    setAllProducts([...allProducts, { ...product, quantity: 1 }]);
  };

  const onDeleteProduct = (product) => {
    const results = allProducts.filter(
      (item) => item.id !== product.id
    );

    setTotal(total - product.price * product.quantity);
    setCountProducts(countProducts - product.quantity);
    setAllProducts(results);
  };

  const onClearCart = () => {
    setAllProducts([]);
    setTotal(0);
    setCountProducts(0);
  };

  return (
    <>
      <Header
        allProducts={allProducts}
        total={total}
        countProducts={countProducts}
        setAllProducts={setAllProducts}
        setTotal={setTotal}
        setCountProducts={setCountProducts}
        onDeleteProduct={onDeleteProduct}
        onClearCart={onClearCart}
      />

      <div className="flex max-w-7xl mx-auto w-full px-6 py-8 gap-8">
        <div className="flex-1">
          <ProductList
            onAddProduct={onAddProduct}
          />
        </div>

        <div className="w-80">
          <Cart
            allProducts={allProducts}
            total={total}
            onDeleteProduct={onDeleteProduct}
            onClearCart={onClearCart}
          />
        </div>
      </div>
    </>
  );
}

export default App;
