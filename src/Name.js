import product from './product';

function ProductName() {
  return <CardTitle>{product.name}</CardTitle>;
}

function CardTitle({ children }) {
  return <h1 className="product-title">{children}</h1>;
}

export default ProductName;
