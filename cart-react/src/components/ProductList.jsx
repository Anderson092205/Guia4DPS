import React from "react";
import { productStyles } from "../styles/product.styles";
import { data } from "../data/data";

export const ProductList = ({
    allProducts,
    setAllProducts,
    total,
    setTotal,
    countProducts,
    setCountProducts,
}) => {

    const onAddToCart = (product) => {
        // Verificamos si el producto ya existe en el carrito
        const productExists = allProducts.find(item => item.id === product.id);

        if (productExists) {
            const products = allProducts.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );

            setTotal(total + product.price);
            setCountProducts(countProducts + 1);
            return setAllProducts(products);
        }

        // Si es un producto nuevo en el carrito
        setTotal(total + product.price);
        setCountProducts(countProducts + 1);
        setAllProducts([...allProducts, { ...product, quantity: 1 }]);
    };

    return (
        <main className={productStyles.layout} data-purpose="book-listing-container">
            <section className={productStyles.grid}>
                {/* CORRECCIÓN: Usamos data.map() directamente dentro de llaves 
                    para renderizar la lista dinámicamente.
                */}
                {data.map((product) => (
                    <article
                        className={productStyles.card}
                        data-purpose="book-card"
                        key={product.id}
                    >
                        <div className={productStyles.imageWrapper}>
                            <img
                                alt={product.title}
                                className={productStyles.image}
                                src={product.urlImage}
                            />
                        </div>
                        <div className={productStyles.content}>
                            <h2 className={productStyles.title}>
                                {product.title}
                            </h2>
                            <p className={productStyles.author}>{product.author}</p>
                            <div className={productStyles.footer}>
                                <span className={productStyles.price}>${product.price}</span>
                                <button
                                    className={productStyles.addButton}
                                    data-purpose="add-to-cart-btn"
                                    onClick={() => onAddToCart(product)}
                                >
                                    Añadir al carrito
                                </button>
                            </div>
                        </div>
                    </article>
                ))}
            </section>
        </main>
    );
};