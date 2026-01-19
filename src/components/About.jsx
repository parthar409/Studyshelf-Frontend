import React from "react";

const teamMembers = [
  {
    name: "Bayezid Hossain",
    role: "MERN Stack Developer",
    img: "https://res.cloudinary.com/dzw3qwfpw/image/upload/f_auto,q_auto,w_400/emon_fctx17.png",
    linkedin: "https://www.linkedin.com/in/bayezid5094/",
  },
  {
    name: "Partha Sarathi Roy",
    role: "App Developer",
    img: "https://res.cloudinary.com/dzw3qwfpw/image/upload/v1768415235/partha_tpndvl.jpg",
    linkedin: "https://www.linkedin.com/in/parthar409/",
  },
];

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-14 text-gray-800">
      {/* Hero */}
      <h1 className="text-5xl font-extrabold mb-14 text-center text-purple-700">
        Discover the World Through Books
      </h1>

      {/* Feature Cards */}
      <div className="grid md:grid-cols-3 gap-10 mb-20">
        {[{
          title: "All Genres Covered",
          img: "https://images.unsplash.com/photo-1719310469053-8c5c0c6803d3?auto=format&fit=crop&w=900&q=90",
          desc: "From novels to textbooks, self-help to history — explore books of all kinds in one place."
        }, {
          title: "Free & Premium Books",
          img: "https://plus.unsplash.com/premium_photo-1681488394409-5614ef55488c?auto=format&fit=crop&w=900&q=90",
          desc: "Access a vast collection of free books or choose premium titles for an enhanced reading experience."
        }, {
          title: "Our Mission",
          img: "https://plus.unsplash.com/premium_photo-1661889038120-4e8c7eccbf73?auto=format&fit=crop&w=900&q=90",
          desc: "To make reading accessible, affordable, and enjoyable for everyone — anytime, anywhere."
        }].map((card) => (
          <div key={card.title} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition">
            <img
              src={card.img}
              alt={card.title}
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="p-6 text-center">
              <h2 className="text-2xl font-semibold mb-2">{card.title}</h2>
              <p className="text-gray-600">{card.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Team */}
      <section className="mb-20 text-center">
        <h2 className="text-4xl font-bold mb-10 text-blue-700">Meet Our Team</h2>
        <div className="grid sm:grid-cols-2 gap-12 max-w-3xl mx-auto">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center hover:shadow-2xl hover:scale-105 transition"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-36 h-36 rounded-full object-cover mb-4"
              />
              <h3 className="text-xl font-semibold">{member.name}</h3>
              <p className="text-gray-600 mb-3">{member.role}</p>
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 font-medium hover:underline"
              >
                LinkedIn Profile
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-12 text-center">
        <h2 className="text-3xl font-bold mb-4 text-blue-700">Get in Touch</h2>
        <p className="mb-6 text-gray-700">
          Have questions or want to work with us? We'd love to hear from you!
        </p>
        <a
          href="/contact"
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition"
        >
          Contact Us
        </a>
      </section>
    </div>
  );
};

export default About;
