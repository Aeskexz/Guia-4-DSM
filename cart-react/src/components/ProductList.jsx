import React from "react";
import { productStyles } from "../styles/product.styles";
import { data } from "../data/data";

export const ProductList = ({
  onAddProduct,
}) => {

  return (
    <section>
      <div className={productStyles.grid}>
        {data.map((product) => (
          <article
            className={productStyles.card}
            key={product.id}
          >
            <div className={productStyles.imageWrapper}>
              <img
                src={product.urlImage}
                alt={product.title}
                className={productStyles.image}
              />
            </div>

            <div className={productStyles.content}>
              <div>
                <h2 className={productStyles.title}>
                  {product.title}
                </h2>
                <p className={productStyles.author}>
                  {product.author}
                </p>
              </div>

              <div className={productStyles.footer}>
                <span className={productStyles.price}>
                  ${product.price}
                </span>

                <button
                  className={productStyles.addButton}
                  onClick={() => onAddProduct(product)}
                >
                  Añadir al carrito
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
