import React, { useState } from "react";
import { headerStyles } from "../styles/header.styles";
import { ShoppingCart, CircleX } from "lucide-react";

export const Header = ({
  allProducts,
  total,
  countProducts,
  onDeleteProduct,
}) => {
  const [active, setActive] = useState(false);

  return (
    <header className={headerStyles.header}>
      <h1 className={headerStyles.title}>
        Tienda de Libros
      </h1>

      <div className="relative">
        <div className="relative cursor-pointer" onClick={() => setActive(!active)}>
          <ShoppingCart className={headerStyles.cartIcon} />
          <span className={headerStyles.badge}>
            {countProducts}
          </span>
        </div>

        {active && (
          <div className="absolute right-0 mt-4 z-10 bg-white w-80 shadow-lg rounded-xl p-4 border border-gray-200">
            {allProducts.length ? (
              <>
                <div className="max-h-96 overflow-y-auto">
                  {allProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex justify-between items-center border-b py-3 last:border-b-0"
                    >
                      <div className="flex items-center gap-3">
                        <img src={product.urlImage} alt={product.title} className="w-12 h-16 object-cover rounded" />
                        <div>
                          <p className="text-sm font-medium text-gray-800">
                            {product.title}
                          </p>
                          <p className="text-xs text-gray-500">
                            ${product.price} x {product.quantity}
                          </p>
                        </div>
                      </div>

                      <CircleX
                        className="w-5 h-5 text-red-500 hover:text-red-700 cursor-pointer transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteProduct(product);
                        }}
                      />
                    </div>
                  ))}
                </div>

                <div className="flex justify-between mt-4 pt-4 border-t border-gray-100 font-bold text-gray-800">
                  <span>Total:</span>
                  <span>${total}</span>
                </div>
              </>
            ) : (
              <p className="text-center text-gray-500 py-4">
                El carrito está vacío
              </p>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
