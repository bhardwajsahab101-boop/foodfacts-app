import FoodCard from "./FoodCard";

function FoodList({ products }) {
  if (!products || products.length === 0) {
    return (
      <p className="no-results">
        No results found. Try searching for a food item!
      </p>
    );
  }

  return (
    <div className="food-list">
      {products.map((product) => (
        <FoodCard key={product.code} product={product} />
      ))}
    </div>
  );
}

export default FoodList;
