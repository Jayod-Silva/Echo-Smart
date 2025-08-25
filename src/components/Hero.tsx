import { FaChevronDown } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { BiCloudUpload } from "react-icons/bi";

const Hero = () => {
  return (
    <section className="relative flex flex-col justify-center items-center text-center w-full h-screen text-white font-poppins overflow-hidden bg-transparent">
      <video
        className="absolute top-0 left-0 w-full h-full object-cover shadow-[0_0_25px_rgba(0,0,0,0.69)] z-[-1]"
        autoPlay
        muted
        loop
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      <h2 className="text-[2.8rem] md:text-[3.8rem] lg:text-[4.6rem] font-extrabold mb-5 text-white animate-zoomIn">
        <span className="text-[#33d099]">Revolutionary</span> Smart Waste Management
      </h2>

      <p className="text-base max-w-xl mt-5 opacity-0 animate-[zoomIn_1s_ease-out_0.4s_forwards]">
        Earn EcoCoins for responsible waste management and reducing Sri Lanka's environmental impact.
        Trade coins for eco-products and support a greener future.
      </p>

      <div className="flex flex-wrap gap-4 justify-center mt-16 opacity-0 animate-[zoomIn_1s_ease-out_0.5s_forwards]">
        <Link to="/wastereport">
          <button className="flex items-center bg-gradient-to-r from-[#11a37f] to-[#159d9d] text-white font-semibold px-6 py-3 rounded-full text-lg transition hover:bg-[#167050] hover:text-[#d0dcd9]">
            <BiCloudUpload className="w-6 h-6 mr-2" />
            Upload Waste Report
          </button>
        </Link>
        <Link to="/aboutus">
          <button className="border-2 border-[#36a880] text-white font-medium px-8 py-3 rounded-full text-lg transition hover:bg-[#167050] hover:border-[#167050] hover:text-[#d0dcd9]">
            Learn More
          </button>
        </Link>
      </div>

      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-white/80 z-10 opacity-0 animate-[zoomIn_1s_ease-out_2s_forwards]">
        <span className="mb-2 text-sm">Scroll to discover</span>
        <FaChevronDown className="text-lg animate-bounce" />
      </div>
    </section>
  );
};

export default Hero;
