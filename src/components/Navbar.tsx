import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { IoPersonCircle } from 'react-icons/io5';
import { useUserProfileContext } from '../context/UserProfileContext';
 


interface NavLink {
  name: string;
  path: string;
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { profile } = useUserProfileContext();

  const navLinks: NavLink[] = [
    { name: "Home", path: "/" },
    { name: "Report Waste", path: "/wastereport" },
    { name: "Marketplace", path: "/marketplace" }
  ];

  const handleAboutClick = () => {
    if (location.pathname === '/') {
      const aboutSection = document.getElementById('about');
      if (aboutSection) aboutSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => {
        const aboutSection = document.getElementById('about');
        if (aboutSection) aboutSection.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
    setIsOpen(false);
  };

  const handleContactClick = () => {
    navigate('/contact');
    setIsOpen(false);
  };

  const handleProfileClick = () => {
    navigate('/profile');
  };

  return (
    <div className="font-poppins fixed top-2 left-0 right-0 z-50 bg-[rgba(17,16,16,0.52)] backdrop-blur-sm rounded-[50px] px-4 md:px-8 py-3 mx-auto w-[90%] flex items-center justify-between">
      <img
        src="/logo.png"
        alt="Echo_Logo"
        className="w-20 cursor-pointer"
        onClick={() => navigate('/')}
      />

      {/* Desktop Links */}
      <ul className="hidden md:flex items-center gap-8 ml-10 bg-[rgba(65,63,63,0.91)] rounded-[32px] px-6 py-2">
        {navLinks.map(link => (
          <li key={link.name}>
            <a
              href={link.path}
              className="text-white text-base hover:text-[#33d099] transition"
            >
              {link.name}
            </a>
          </li>
        ))}
        <li>
          <button
            onClick={handleAboutClick}
            className="text-white text-base hover:text-[#33d099] transition"
          >
            About Us
          </button>
        </li>
        <li>
          <button
            onClick={handleContactClick}
            className="ml-6 bg-gradient-to-r from-[#11a37f] to-[#159d9d] text-white px-5 py-2 rounded-[20px] text-base hover:bg-[#28a57a] transition"
          >
            Contact
          </button>
        </li>
      </ul>

      {/* Profile Icon */}
      <div
        className="hidden md:flex items-center cursor-pointer ml-5"
        onClick={handleProfileClick}
      >
        {profile?.profile_picture ? (
          <img
            src={profile.profile_picture}
            alt="Profile"
            className="w-[2.6rem] h-[2.6rem] rounded-full object-cover border-[2.5px] border-emerald-600"
          />
        ) : (
          <IoPersonCircle className="w-[2.6rem] h-[2.6rem] text-white border-[2.5px] border-emerald-600 rounded-full hover:bg-[rgba(33,196,142,0.69)] transition" />
        )}
      </div>

      {/* Hamburger Button (Mobile) */}
      <button
        className="md:hidden ml-auto text-white text-3xl"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <HiX /> : <HiMenuAlt3 />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-[80px] left-0 right-0 bg-[rgba(30,30,30,0.95)] backdrop-blur-md rounded-xl mx-4 p-6 md:hidden z-40">
          <ul className="flex flex-col gap-4 text-white">
            {navLinks.map(link => (
              <li key={link.name}>
                <a
                  href={link.path}
                  className="text-base block hover:text-[#33d099]"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li>
              <button
                onClick={handleAboutClick}
                className="text-left text-white text-base hover:text-[#33d099]"
              >
                About Us
              </button>
            </li>
            <li>
              <button
                onClick={handleContactClick}
                className="w-full text-left mt-2 bg-gradient-to-r from-[#11a37f] to-[#159d9d] text-white px-4 py-2 rounded-[20px]"
              >
                Contact
              </button>
            </li>
            <li>
              <button
                onClick={handleProfileClick}
                className="flex items-center gap-2 mt-4 text-white"
              >
                {profile?.profile_picture ? (
                  <img
                    src={profile.profile_picture}
                    alt="Profile"
                    className="w-[2rem] h-[2rem] rounded-full object-cover border-[2.5px] border-emerald-600"
                  />
                ) : (
                  <IoPersonCircle className="w-[2rem] h-[2rem] text-white border-[2.5px] border-emerald-600 rounded-full" />
                )}
                Profile
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;
