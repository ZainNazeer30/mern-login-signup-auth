import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-gray-300 shadow-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-semibold text-gray-700">Mern-Login-Signup</h1>

          <div className="space-x-6">
            <Link to="/" className="text-gray-600 hover:text-gray-800">Home</Link>
            <Link to="/signup" className="text-gray-600 hover:text-gray-800">Sign Up</Link>
            <Link to="/login" className="text-gray-600 hover:text-gray-800">Login</Link>
          </div>
        </div>
      </nav>

      {/* Header Section */}
      <header className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome to Our Website
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          A clean and simple homepage layout using Tailwind CSS. 
          This section can contain your project description, tagline or welcome message.
        </p>

        <div className="mt-6 flex justify-center gap-4">
          <Link 
            to="/signup"
            className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-700"
          >
            Get Started
          </Link>

          <Link 
            to="/login"
            className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
          >
            Login
          </Link>
        </div>
      </header>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-semibold text-gray-800 text-center mb-10">
          What We Offer
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
            <h4 className="text-xl font-semibold mb-2 text-gray-800">Feature One</h4>
            <p className="text-gray-600">A short description about this feature or service you provide.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
            <h4 className="text-xl font-semibold mb-2 text-gray-800">Feature Two</h4>
            <p className="text-gray-600">Explain what makes your website useful or unique.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
            <h4 className="text-xl font-semibold mb-2 text-gray-800">Feature Three</h4>
            <p className="text-gray-600">Another useful feature your users can benefit from.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white text-center py-4 border-t">
        <p className="text-gray-600 text-sm">© 2025 MyWebsite. All rights reserved.</p>
      </footer>

    </div>
  );
};

export default Home;
