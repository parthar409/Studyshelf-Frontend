import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import Home from "./home/Home";
import Courses from "./courses/Courses";
import Signup from "./components/Signup";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Articles from "./components/Articles";
import Footer from "./components/Footer";
import SearchResults from "./pages/SearchResults";

import { Toaster } from "react-hot-toast";
import { useAuth } from "./context/AuthProvider";

function App() {
  const [authUser] = useAuth();

  return (
    <div className="dark:bg-slate-900 dark:text-white">
      <Navbar />

      <div className="pt-20">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/search-results" element={<SearchResults />} />

          {/* Protected Routes */}
          <Route
            path="/course"
            element={authUser ? <Courses /> : <Navigate to="/signup" />}
          />
          <Route
            path="/articles"
            element={authUser ? <Articles /> : <Navigate to="/signup" />}
          />
          <Route
            path="/about"
            element={authUser ? <About /> : <Navigate to="/signup" />}
          />
        </Routes>
      </div>

      <Toaster />
      <Footer />
    </div>
  );
}

export default App;