function ProductsCard({ name, price, addToCart }) {
  return (
    <article className="product-card">
      <div className="product-card__icon" aria-hidden="true">
        {name.slice(0, 1)}
      </div>
      <h2>{name}</h2>
      <p className="product-card__price">₹{price.toLocaleString("en-IN")}</p>
      <button type="button" onClick={addToCart}>Add to Cart</button>
    </article>
  );
}

export default ProductsCard;