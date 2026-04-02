import { useNavigate } from 'react-router-dom'

export default function FoodCard({ product }) {
  const navigate = useNavigate()
  const { product_name, brands, nutriments, image_small_url, code } = product

  const handleClick = () => navigate(`/product/${code}`)

  return (
    <div className="food-card" onClick={handleClick} style={{ cursor: 'pointer' }}>
      {image_small_url ? <img src={image_small_url} alt={product_name} /> : <p>No Image</p>}
      <h2>{product_name || "Unknown Product"}</h2>
      <p>{brands || "Unknown Brand"}</p>
      <p>Calories: {nutriments?.['energy-kcal_100g'] || 0} kcal</p>
      <p>Protein: {nutriments?.proteins_100g || 0} g</p>
      <p>Carbs: {nutriments?.carbohydrates_100g || 0} g</p>
      <p>Fat: {nutriments?.fat_100g || 0} g</p>
    </div>
  )
}
