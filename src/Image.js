import product from './product';

function ProductImage() {
  return <img src={product.image} alt={product.name} className="product-image" />;
}

export default ProductImage;
