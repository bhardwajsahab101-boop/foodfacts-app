import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import ErrorMessage from '../components/ErrorMessage';

export default function DetailPage({ saved, dispatch }) {
  const { barcode } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const isSaved = saved.some(p => p.code === barcode);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await axios.get(
          `https://world.openfoodfacts.org/api/v2/product/${barcode}.json`,
          { signal }
        );
        if (!signal.aborted) {
          setProduct(data.product);
        }
      } catch (err) {
        if (signal.aborted) return;
        if (err.name !== 'AbortError') {
          setError('Product not found');
        }
      } finally {
        if (!signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProduct();

    return () => {
      controller.abort();
    };
  }, [barcode]);

  const toggleSave = () => {
    if (isSaved) {
      dispatch({ type: 'REMOVE', code: barcode });
    } else {
      dispatch({ type: 'ADD', product });
    }
  };

  if (loading) {
    return (
      <div className="loading" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        Loading product details...
      </div>
    );
  }

  if (error) return <ErrorMessage message={error} />;

  if (!product) return <div className="loading">Product not found</div>;

  return (
    <div className="detail-page">
      <button 
        onClick={() => navigate(-1)} 
        aria-label="Go back"
      >
        ← Back
      </button>
      {product.image_small_url && (
        <img 
          src={product.image_small_url} 
          alt={product.product_name || 'Product image'}
          loading="lazy"
        />
      )}
      <h1>{product.product_name || 'Unknown'}</h1>
      <p>{product.brands}</p>
      <div className="nutriments">
        Calories: {product.nutriments?.['energy-kcal_100g'] || 0} kcal/100g
        <br />
        Protein: {product.nutriments?.proteins_100g || 0} g/100g
        <br />
        Carbs: {product.nutriments?.carbohydrates_100g || 0} g/100g
        <br />
        Fat: {product.nutriments?.fat_100g || 0} g/100g
      </div>
      <button onClick={toggleSave} aria-label={isSaved ? 'Remove from saved' : 'Save for later'}>
        {isSaved ? 'Remove from Saved' : 'Save for Later'}
      </button>
    </div>
  );
}
