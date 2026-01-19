import React, { useEffect, useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import axios from "axios";
import Cards from "./Cards";

function Freebook() {
  const [book, setBook] = useState([]);

  useEffect(() => {
    const getBook = async () => {
      try {
        const res = await axios.get(
          import.meta.env.VITE_API_URL + "/book"
        );

        // only free books
        const freeBooks = res.data.filter(
          (item) => item.price === 0
        );

        setBook(freeBooks);
      } catch (error) {
        console.error("Error fetching free books:", error);
      }
    };

    getBook();
  }, []);

  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
      <div>
        <h1 className="font-semibold text-xl pb-2">
          Free Offered Courses
        </h1>
        <p>
          Even in the crowd of the city, there’s a quiet loneliness.
          A smile remains, yet a tear hides in the corner of the eye.
          Everything seems fine, and yet—something feels heavy,
          like there was something left unsaid.
        </p>
      </div>

      <div className="mt-6">
        <Slider {...settings}>
          {book.map((item) => (
            <Cards key={item._id || item.id} item={item} />
          ))}
        </Slider>
      </div>
    </div>
  );
}

export default Freebook;