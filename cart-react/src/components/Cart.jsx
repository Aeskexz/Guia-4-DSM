import React from "react";
import { cartStyles } from "../styles/cart.styles";
import { CircleX } from "lucide-react";

export const Cart = ({
  allProducts,
  total,
  onDeleteProduct,
  onClearCart,
}) => {
  return (
    <aside className={cartStyles.cartPanel} data-purpose="cart-sidebar">
      <div className={cartStyles.section}>
        <p className={cartStyles.sectionTitle}>
          Tu Carrito
        </p>

        {allProducts.length ? (
          <>
            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
              {allProducts.map((product) => (
                <div
                  key={product.id}
                  className={cartStyles.itemRow}
                >
                  <div className="flex-1">
                    <div className={cartStyles.itemContainer}>
                      <span className={cartStyles.itemTitle}>
                        {product.quantity}x {product.title}
                      </span>
                      <span className={cartStyles.itemPrice}>
                        ${product.price * product.quantity}
                      </span>
                    </div>
                  </div>

                  <button
                    className={cartStyles.removeBtn}
                    onClick={() => onDeleteProduct(product)}
                    data-purpose="remove-item"
                  >
                    <CircleX className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>

            <div className={cartStyles.totalRow}>
              <span className={cartStyles.totalLabel}>
                Total:
              </span>
              <span className={cartStyles.totalValue}>
                ${total}
              </span>
            </div>

            <div className={cartStyles.actions}>
              <button
                className={cartStyles.clearBtn}
                onClick={onClearCart}
              >
                Limpiar carrito
              </button>

              <button className={cartStyles.payBtn}>
                Pagar
              </button>
            </div>
          </>
        ) : (
          <p className={cartStyles.emptyState}>
            El carrito está vacío
          </p>
        )}
      </div>
    </aside>
  );
};
