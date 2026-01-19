import React, { useState } from "react";
import axios from "axios";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        import.meta.env.VITE_API_URL + "/contact/contact",
        formData
      );

      alert("✅ Message sent successfully!");
      console.log("Server response:", res.data);

      // clear form
      setFormData({
        name: "",
        email: "",
        number: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("❌ Submission error:", error);
      alert("Something went wrong while sending the message.");
    }
  };

  return (
    <section className="py-20 bg-gray-100 dark:bg-slate-900 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-purple-700 mb-10">
          Contact Us
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white dark:bg-slate-800 p-8 rounded-lg shadow-lg"
        >
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="p-3 rounded-md border dark:bg-slate-700 dark:text-white"
            required
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            className="p-3 rounded-md border dark:bg-slate-700 dark:text-white"
            required
          />

          <input
            type="tel"
            name="number"
            value={formData.number}
            onChange={handleChange}
            placeholder="Your Number"
            className="p-3 rounded-md border dark:bg-slate-700 dark:text-white"
            required
          />

          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Subject"
            className="p-3 rounded-md border dark:bg-slate-700 dark:text-white"
          />

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Message"
            rows="4"
            className="md:col-span-2 p-3 rounded-md border dark:bg-slate-700 dark:text-white"
            required
          ></textarea>

          <button
            type="submit"
            className="md:col-span-2 bg-purple-700 text-white py-3 rounded-md hover:bg-purple-800 transition duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;