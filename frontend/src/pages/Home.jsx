import React from "react";
import { Link } from "react-router-dom";
import jobSeekerImg from "../assets/job-seeker.jpg";
import jobProviderImg from "../assets/job-seeker.jpg";
import entrepreneurImg from "../assets/job-seeker.jpg";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
    <Navbar />
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-blue-50 to-purple-100 px-6 py-12">
      
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          Step Into Your Power — Choose Your Path Forward
        </h1>
        <p className="text-gray-600 text-lg">
          Whether you’re seeking opportunities, creating them, or building your dream — we’re here to elevate your journey.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <Link to="/find-job" className="bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
          <img src={jobSeekerImg} alt="Find Job" className="w-40 h-40 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-pink-600 mb-2 text-center">Unlock Opportunities</h2>
          <p className="text-gray-600 text-center">
            Discover flexible jobs tailored for your lifestyle and skills.
          </p>
        </Link>
        <Link to="/offer-job" className="bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
          <img src={jobProviderImg} alt="Give Job" className="w-40 h-40 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-blue-600 mb-2 text-center">Empower Through Employment</h2>
          <p className="text-gray-600 text-center">
            Post job openings and uplift women by offering real-world roles.
          </p>
        </Link>
        <Link to="/entrepreneur" className="bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
          <img src={entrepreneurImg} alt="Entrepreneur" className="w-40 h-40 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-purple-600 mb-2 text-center">Ignite Your Enterprise</h2>
          <p className="text-gray-600 text-center">
            Start or grow your own venture with resources and support.
          </p>
        </Link>
      </div>
    </div>
    </>
  );
}
