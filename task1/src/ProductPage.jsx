import ProductHeader from './components/ProductHeader';
import ProductDetails from './components/ProductDetails';
import ProductFooter from './components/ProductFooter';
import './ProductPage.css';

function ProductPage() {
  return (
    <div className="product-page">
      <ProductHeader />
      <ProductDetails />
      <ProductFooter />
    </div>
  );
}

export default ProductPage;
