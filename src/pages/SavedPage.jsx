import { Link } from 'react-router-dom'
import FoodCard from '../components/FoodCard'

export default function SavedPage({ saved, dispatch }) {
  if (saved.length === 0) {
    return (
      <div className="saved-empty">
        <h2>Saved Items</h2>
        <p>No items saved yet. Search and save from detail page!</p>
      </div>
    )
  }

  return (
    <div>
      <h2>Saved Items ({saved.length})</h2>
      {saved.map(product => (
        <div key={product.code} className="saved-item">
          <FoodCard product={product} />
          <button onClick={() => dispatch({ type: 'REMOVE', code: product.code })}>
            Remove
          </button>
          <Link to={`/product/${product.code}`}>View Details</Link>
        </div>
      ))}
    </div>
  )
}
