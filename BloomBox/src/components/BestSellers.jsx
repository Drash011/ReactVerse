
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Classic Red Rose Bouquet",
    price: 1299,
    oldPrice: 1699,
    discount: "19% OFF",
    rating: 4.9,
    reviews: 480,
    tag: "Bestseller",
    image: "https://i.pinimg.com/736x/58/f9/f7/58f9f71fdfd39f09e0191b90b4566821.jpg"
  },
  {
    id: 2,
    name: "Pink Lily Delight",
    price: 1499,
    oldPrice: 1899,
    discount: "21% OFF",
    rating: 4.8,
    reviews: 312,
    tag: "Popular",
    image: "https://i.pinimg.com/1200x/b7/a6/e5/b7a6e518fe007c9b13e6db7ad113f736.jpg"
  },
  {
    id: 3,
    name: "Teddy & Chocolate Combo",
    price: 1799,
    oldPrice: 2299,
    discount: "22% OFF",
    rating: 4.7,
    reviews: 276,
    tag: "New",
    image: "https://i.pinimg.com/736x/95/7a/ba/957abad939f8715f9a2738621c6c0e8c.jpg"
  },
  {
    id: 4,
    name: "Premium Mixed Bouquet",
    price: 1899,
    oldPrice: 2499,
    discount: "24% OFF",
    rating: 4.9,
    reviews: 198,
    tag: "Limited",
    image: "https://i.pinimg.com/736x/2c/01/2f/2c012fed94b5ef075a2d40508ef2f97b.jpg"
  }
];

function ProductCard({
  product,
  addToCart,
  wishlist,
  toggleWishlist
}) {
  const [quantity, setQuantity] = useState(1);

  const isWishlisted = wishlist.includes(product.name);

  return (
    <div className="product-card">

      <div className="product-image-wrap">

        <img
          src={product.image}
          alt={product.name}
        />

        <span className="product-tag">
          {product.tag}
        </span>

        <button
          className={isWishlisted ? "wish-button wished" : "wish-button"}
          onClick={() => toggleWishlist(product.name)}
          aria-label="Toggle wishlist"
        >
          {isWishlisted ? "♥" : "♡"}
        </button>

      </div>

      <div className="product-info">

        <h3>{product.name}</h3>

        <div className="rating">
          <span>★★★★★</span>
          <small>
            {product.rating} ({product.reviews})
          </small>
        </div>

        <div className="price-row">

          <b>₹{product.price.toLocaleString("en-IN")}</b>

          <del>
            ₹{product.oldPrice.toLocaleString("en-IN")}
          </del>

          <span>{product.discount}</span>

        </div>

        <div className="product-actions">

          <div className="quantity-control">

            <button
              onClick={() =>
                setQuantity((value) =>
                  value > 1 ? value - 1 : 1
                )
              }
            >
              −
            </button>

            <span>{quantity}</span>

            <button
              onClick={() =>
                setQuantity((value) => value + 1)
              }
            >
              +
            </button>

          </div>

          <button
            className="cart-button"
            onClick={() => addToCart(product.name, quantity)}
          >
            🛒 Add to Cart
          </button>

        </div>

      </div>

    </div>
  );
}

function BestSellers({
  addToCart,
  wishlist,
  toggleWishlist
}) {
  return (
    <section id="products" className="products-section section-wrap">

      <div className="section-heading">

        <span className="heading-flourish">⌁</span>

        <h2>
          Best <em>Sellers</em>
        </h2>

        <span className="heading-flourish">⌁</span>

        <p>
          Our most loved flowers and gifts, chosen by customers like you.
        </p>

        <a href="#gifts" className="view-all">
          View All →
        </a>

      </div>

      <div className="product-grid">

        {products.map((product) => (

          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
          />

        ))}

      </div>

    </section>
  );
}

export default BestSellers;
