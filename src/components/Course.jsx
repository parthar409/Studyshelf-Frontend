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
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
      <div className="mt-8 text-center">
        <h1 className="text-2xl md:text-4xl">
          Welcome — It’s Wonderful to Have{" "}
          <span className="text-pink-500"> You!</span>
        </h1>

        <p className="mt-12">
          At StudyShelf, we believe the right book can spark a lifetime of growth.
          Our curated collection includes classics, bestsellers, and empowering
          reads for every learner. From fiction to self-development, each title
          opens doors to ideas. Explore, discover, and let every page move to
          potential.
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