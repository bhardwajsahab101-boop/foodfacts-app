import useFoodSearch from "../hooks/useFoodSearch";
import SearchBar from "../components/SearchBar";
import FoodList from "../components/FoodList";
import ErrorMessage from "../components/ErrorMessage";

export default function HomePage() {
  const { results, loading, error, searchFood } = useFoodSearch();

  return (
    <div className="home-page">
      <h1>FoodFacts - Search Nutrition Info</h1>
      <SearchBar onSearch={searchFood} />
      {error && <ErrorMessage message={error} />}
      {loading && <div className="loading">Searching...</div>}
      {!loading && results.length > 0 && <FoodList products={results} />}
      {!loading && !error && results.length === 0 && (
        <p className="initial-message">
          Search for any food item to get started!
        </p>
      )}
    </div>
  );
}
