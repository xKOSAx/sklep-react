function ProductCard({ product }) {
    return (
      <div className="card">
        <img
          src={product.thumbnail}
          alt={product.title}
        />
  
        <h3>{product.title}</h3>
  
        <p>
          <strong>Cena:</strong> {product.price} $
        </p>
  
        <p>
          <strong>Kategoria:</strong>{" "}
          {product.category}
        </p>
      </div>
    );
  }
  
  export default ProductCard;