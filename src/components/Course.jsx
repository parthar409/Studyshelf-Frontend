import React, { useEffect, useState } from "react";
import Cards from "./Cards";
import axios from "axios";

function Course() {
  const [book, setBook] = useState([]);

  useEffect(() => {
    const getBook = async () => {
      try {
        const res = await axios.get(
          import.meta.env.VITE_API_URL + "/book"
        );
        setBook(res.data);
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };

    getBook();
  }, []);

  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-2">
      <div className="mt-6 text-center">
        {/* Mobile heading */}
        <h1 className="text-2xl font-semibold md:hidden">
          Discover Your <span className="text-pink-500">Great Read</span>
        </h1>

        {/* Laptop / Large screen heading */}
        <h1 className="hidden md:block text-4xl font-semibold">
          Discover Your Next <span className="text-pink-500">Great Read</span>
        </h1>


        {/* Mobile version (1 line only) */}
        <p className="mt-4 text-gray-600 md:hidden">
          A curated collection of books designed to inspire learning, curiosity, and personal growth.
        </p>

        {/* Laptop / Large screen version (2 lines) */}
        <p className="mt-4 max-w-5xl mx-auto text-gray-600 hidden md:block">
          A carefully selected collection of books crafted to inspire lifelong learning, awaken curiosity, and encourage personal growth. Explore meaningful stories, powerful ideas, and thoughtful knowledge designed to move you forward with purpose.
        </p>
      </div>


      <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
        {book.map((item, index) => (
          <Cards key={item._id || index} item={item} />
        ))}
      </div>
    </div>
  );
}

export default Course;