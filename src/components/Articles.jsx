import React from "react";

const externalArticles = [
  {
    title: "How to Read Many Books Online (Legally) for Free",
    summary: "Explore websites that allow you to access thousands of free books legally.",
    url: "https://medium.com/@watsonwelch/how-to-read-many-books-online-legally-for-free-c30ba371bc9e",
    image: "https://media.istockphoto.com/id/2164475258/photo/full-frame-shot-of-books-in-shelf.jpg?s=612x612&w=0&k=20&c=IbXogbUhp21KF8EBjEJZv6Isiu9boij4RfCI1qBGRIw=",
  },
  {
    title: "10 FREE Websites for Readers That Are So Valuable",
    summary: "Discover top platforms where readers can find quality books at no cost.",
    url: "https://ajaykumar8080.medium.com/10-free-websites-for-readers-that-are-so-valuable-332c014b8f40",
    image: "https://media.istockphoto.com/id/1730872366/photo/library-interior-with-books-on-wooden-bookshelves.jpg?s=612x612&w=0&k=20&c=MdkYDO5vk5JHw64Zo7EFrBjp7btyfq6Khuavkqx8urU=",
  },
  {
    title: "The Best Place for Free Books",
    summary: "A breakdown of the most accessible and trusted sources for free eBooks.",
    url: "https://medium.com/the-shortform/the-best-place-for-free-books-88115d569d63",
    image: "https://images.unsplash.com/photo-1515542706656-8e6ef17a1521?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGJvb2tzaGVsZnxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    title: "Project Gutenberg – Over 75,000 Free Books",
    summary: "A massive digital library offering free classics and public domain books.",
    url: "https://www.gutenberg.org/",
    image: "https://images.unsplash.com/photo-1536411396596-afed9fa3c1b2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGJvb2tzaGVsZnxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    title: "Open Library – Borrow eBooks Freely",
    summary: "A worldwide open eBook library where you can borrow millions of titles.",
    url: "https://openlibrary.org/",
    image: "https://media.istockphoto.com/id/1320176241/photo/wall-wooden-background-classical-library-books-or-library.jpg?s=612x612&w=0&k=20&c=fzc5bDS7K86reiLAU_vZMkj6L4ytyZV67Q0ReorBhYA=",
  },
  {
    title: "Free Academic Books on JSTOR",
    summary: "Access open academic books and journals across various disciplines.",
    url: "https://about.jstor.org/oa-and-free/",
    image: "https://media.istockphoto.com/id/2156166480/photo/large-luxury-modern-bright-interiors-living-room-mockup-illustration-3d-rendering-image.jpg?s=612x612&w=0&k=20&c=JAUOvlmiIa8_mvAQKBnGeKe5IWt1DfSCpkmwHHorFBw=",
  },
  {
    title: "Top Android Apps to Read Books for Free",
    summary: "Discover mobile apps that offer thousands of free books at your fingertips.",
    url: "https://www.makeuseof.com/tag/android-apps-read-books-free/",
    image: "https://media.istockphoto.com/id/1412577911/photo/green-wall-panelling-with-wooden-shelf-in-kitchen-room.jpg?s=612x612&w=0&k=20&c=RwY2kz97yYHbGRImGz6XriKa75BLz5uWxT_l4U3z01M=",
  },
  {
    title: "How Libraries are Going Digital Globally",
    summary: "Learn how traditional libraries are transforming into online hubs for readers.",
    url: "https://www.weforum.org/agenda/2020/10/libraries-digital-books-technology/",
    image: "https://media.istockphoto.com/id/2195561299/photo/public-bookcase-free-library-in-a-suburban-neighborhood.jpg?s=612x612&w=0&k=20&c=H66BZi9ULzqt69uekJML0fcD5Wk8o0P-bxFSngI4_qs=",
  },
];

const Articles = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-extrabold text-center text-purple-700 mb-6">
        Discover Free Book Resources 📖
      </h1>
      <p className="text-gray-600 text-lg text-center mb-12 max-w-3xl mx-auto">
        Trusted platforms offering access to free digital books — from academic texts to timeless novels and everything in between.
      </p>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {externalArticles.map((article, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105 transition duration-300 flex flex-col overflow-hidden"
          >
            <div className="relative">
              <img
                src={article.image}
                alt={article.title}
                className="h-48 w-full object-cover"
              />
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <h2 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
                {article.title}
              </h2>
              <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                {article.summary}
              </p>
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm mt-auto text-blue-600 font-medium hover:underline"
              >
                Read More →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Articles;
