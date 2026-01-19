import React from "react";

function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 pt-10 pb-4 px-4 md:px-8 lg:px-12 shadow-inner">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">

        {/* Contact Info */}
        <div>
          <h2 className="text-xl font-bold text-pink-600 dark:text-pink-400 mb-2">Connect with Us</h2>
          <p className="text-sm">📍 Debidwar, Cumilla 08024</p>
          <p className="text-sm">📞 <strong>Sales:</strong> 01791795094</p>
          <p className="text-sm">📧 <strong>Email:</strong> support@studyshelf.com</p>
          <p className="text-sm">🕒 <strong>Hours:</strong> Sat–Thu, 10 AM–8 PM</p>
          <p className="text-sm">
            💬 <strong>WhatsApp:</strong>{" "}
            <a
              href="https://chat.whatsapp.com/Kqx0892sMHt6WWbEo1GATJ?mode=r_c"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-600 dark:text-pink-400 hover:underline"
            >
              Chat Now
            </a>
          </p>
          <p className="text-sm">
            📍 <strong>Map:</strong>{" "}
            <a
              href="https://www.google.com/maps/@23.4548014,91.1600664,13z?entry=ttu&g_ep=EgoyMDI1MDcxNi4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-600 dark:text-pink-400 hover:underline"
            >
              View on Google Maps
            </a>
          </p>
        </div>

        {/* Explore More */}
        <div>
          <h2 className="text-xl font-bold text-pink-600 dark:text-pink-400 mb-2">Explore More</h2>
          <ul className="space-y-1 text-sm">
            <li><a href="#" className="hover:text-pink-600 dark:hover:text-pink-400">About Us</a></li>
            <li><a href="#" className="hover:text-pink-600 dark:hover:text-pink-400">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-pink-600 dark:hover:text-pink-400">Terms</a></li>
            <li><a href="#" className="hover:text-pink-600 dark:hover:text-pink-400">Blogs</a></li>
            <li><a href="#" className="hover:text-pink-600 dark:hover:text-pink-400">Contact Us</a></li>
          </ul>
        </div>

        {/* My Account */}
        <div>
          <h2 className="text-xl font-bold text-pink-600 dark:text-pink-400 mb-2">My Account</h2>
          <ul className="space-y-1 text-sm">
            <li><a href="#" className="hover:text-pink-600 dark:hover:text-pink-400">Log In</a></li>
            <li><a href="#" className="hover:text-pink-600 dark:hover:text-pink-400">Register</a></li>
            <li><a href="#" className="hover:text-pink-600 dark:hover:text-pink-400">Wish List</a></li>
            <li><a href="#" className="hover:text-pink-600 dark:hover:text-pink-400">Orders</a></li>
            <li><a href="#" className="hover:text-pink-600 dark:hover:text-pink-400">Track Order</a></li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div>
          <h2 className="text-xl font-bold text-pink-600 dark:text-pink-400 mb-2 flex items-center space-x-2">
            <svg className="w-5 h-5 text-pink-500 dark:text-pink-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 4h16v16H4z" fill="none" />
              <path d="M20 4H4v16h16V4zM5 5h14v1.5l-7 4.5-7-4.5V5zm0 3.2l6.65 4.28c.22.14.49.22.75.22s.53-.08.75-.22L19 8.2V19H5V8.2z" />
            </svg>
            <span>Join Our Newsletter</span>
          </h2>

          <p className="text-sm mb-1 text-gray-600 dark:text-gray-300">
            📚 Book alerts, discounts & top reads.
          </p>

          <ul className="text-xs text-gray-500 dark:text-gray-400 mb-3 list-disc list-inside space-y-1">
            <li>🔥 Be the first to know about new arrivals</li>
            <li>📘 Weekly top picks from StudyShelf</li>
          </ul>

          <form className="flex flex-col sm:flex-row items-center sm:space-x-2 space-y-2 sm:space-y-0">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full sm:w-auto flex-grow px-3 py-1 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-pink-400"
            />
            <button
              type="submit"
              className="w-full sm:w-auto bg-pink-500 hover:bg-pink-600 text-white px-4 py-1 rounded text-sm font-medium"
            >
              Subscribe
            </button>
          </form>

          <p className="mt-2 text-xs text-gray-400 dark:text-gray-500">
            We respect your privacy. Unsubscribe anytime.
          </p>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-3 text-xs text-center text-gray-500 dark:text-gray-400">
        <div className="flex justify-center space-x-4 mb-2">
          <a href="#" className="hover:text-pink-600 dark:hover:text-pink-400"><i className="fab fa-facebook"></i></a>
          <a href="#" className="hover:text-pink-600 dark:hover:text-pink-400"><i className="fab fa-linkedin"></i></a>
          <a href="#" className="hover:text-pink-600 dark:hover:text-pink-400"><i className="fab fa-instagram"></i></a>
          <a href="#" className="hover:text-pink-600 dark:hover:text-pink-400"><i className="fab fa-youtube"></i></a>
        </div>
        <p>© {new Date().getFullYear()} <span className="font-semibold text-gray-800 dark:text-white">StudyShelf</span>. All rights reserved.</p>
        <p className="mt-1">Developed by <span className="text-green-600 dark:text-green-400 font-semibold">Bayezid & Partha</span></p>
      </div>
    </footer>
  );
}

export default Footer;