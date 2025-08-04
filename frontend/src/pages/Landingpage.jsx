import Navbar from "../components/Navbar";
import FeaturesSlider from "../components/FeaturesSlider";
import Footer from "../components/Footer";
import heroImg from "../assets/women-hero.jpg"; 

export default function Landing() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <section className="flex items-center justify-center h-[80vh] px-10 bg-gradient-to-r from-pink-100 to-blue-100">
  <div className="flex flex-col md:flex-row items-center justify-between w-full ">
    
    <div className="text-center md:text-left max-w-xl mb-10 md:mb-0">
      <h1 className="text-5xl font-bold text-gray-800 mb-6">
        Skills that empower. Jobs that transform
      </h1>
      <p className="text-lg text-gray-700 mb-8">
        Accessible job matching platform designed for real-life constraints.
      </p>
      <div className="space-x-4">
        <a
          href="/register"
          className="bg-pink-500 text-white px-6 py-3 rounded hover:bg-pink-600 transition"
        >
          Sign Up
        </a>
        <a
          href="/login"
          className="bg-white text-pink-500 px-6 py-3 rounded border border-pink-500 hover:bg-pink-100 transition"
        >
          Login
        </a>
      </div>
    </div>

    <div className="max-w-8xl w-full">
      <img
        src={heroImg}
        alt="Empowered Women"
        className="w-full h-auto object-contain"
      />
    </div>

  </div>
</section>

      <FeaturesSlider />
      <Footer />
    </div>
  );
}
