import { useState } from "react";
import axios from "axios";

function useFoodSearch() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchFood = async (query) => {
    setLoading(true);
    setError(null);

    try {
      const res = await axios.get(
        "https://world.openfoodfacts.org/cgi/search.pl",
        {
          params: {
            search_terms: query,
            fields: "code,product_name,image_small_url,brands,nutriments",
            json: true,
            page_size: 20,
          },
          timeout: 10000,
        },
      );

      const products = res.data?.products || [];

      const formatted = products
        .filter((item) => item.code)
        .map((item) => ({
          code: item.code,
          product_name: item.product_name || "Unknown Product",
          brands: item.brands || "Unknown Brand",
          image_small_url: item.image_small_url,
          nutriments: item.nutriments || {},
        }));

      setResults(formatted);
    } catch (err) {
      console.error("useFoodSearch error:", err);
      const message =
        err.response?.data?.error ||
        err.response?.statusText ||
        err.message ||
        "Failed to fetch data";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return { results, loading, error, searchFood };
}

export default useFoodSearch;
