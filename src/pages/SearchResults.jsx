import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Cards from "../components/Cards";

function SearchResults() {
  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state || {};
  const results = Array.isArray(state.results) ? state.results : [];
  const query = state.query || "";

  useEffect(() => {
    if (!location.state) {
      navigate("/");
    }
  }, [location.state, navigate]);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">
        Search Results for:{" "}
        <span className="text-blue-600">"{query}"</span>
      </h2>

      {results.length === 0 ? (
        <p className="text-gray-500">
          No books found matching your search.
        </p>
      ) : (
        <div className="flex flex-wrap justify-center gap-6">
          {results.map((book) => (
            <Cards key={book._id || book.id} item={book} />
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchResults;