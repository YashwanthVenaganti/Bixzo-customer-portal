"use client";

import React from "react";
import styles from "./ProductCard.module.css";
import { useCart } from "@/context/CartContext";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const {
    title,
    price,
    originalPrice,
    image,
    category,
    rating = { rate: 4.5, count: 50 },
    badge,
  } = product;

  return (
    <div className={styles.card}>
      {badge && <span className={styles.badge}>{badge}</span>}

      <div className={styles.imageContainer}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={title} className={styles.productImage} />
      </div>

      <div className={styles.content}>
        <span className={styles.categoryTag}>{category}</span>
        <h3 className={styles.title} title={title}>
          {title}
        </h3>

        <div className={styles.ratingRow}>
          <span>★ {rating.rate}</span>
          <span className={styles.reviewCount}>({rating.count} reviews)</span>
        </div>

        

        <button
          className={styles.addBtn}
          onClick={() => addToCart(product, 1)}
          type="button"
        >
          <ShoppingCartOutlinedIcon style={{ fontSize: "1.1rem" }} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
