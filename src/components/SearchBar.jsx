import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [validationError, setValidationError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setValidationError("Please enter a search term");
      return;
    }
    if (trimmed.length < 2) {
      setValidationError("Search term must be at least 2 characters");
      return;
    }
    setValidationError("");
    onSearch(trimmed);
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for a food..."
        className={validationError ? "error" : ""}
      />
      <button type="submit">Search</button>
      {validationError && <p className="validation-error">{validationError}</p>}
    </form>
  );
}
