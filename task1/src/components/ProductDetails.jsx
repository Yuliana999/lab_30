import Description from './Description';
import Features from './Features';
import './ProductDetails.css';

function ProductDetails() {
  return (
    <section className="product-details">
      <Description />
      <Features />
    </section>
  );
}

export default ProductDetails;
