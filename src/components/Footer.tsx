import { 
  Leaf, 
  MapPin, 
  Award,  
  Mail,
  ArrowRight,
  Shield,
  Facebook,
  Instagram,
  Linkedin,
  Github,
  Phone
} from 'lucide-react';
import logo from '../../public/logo.png'; 
import { RiHeart2Fill } from "react-icons/ri";


const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#11a37f]/10 via-transparent to-[#159d9d]/10"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-50 h-12">
               <img src={logo} alt="Logo" className="w-22 h-10 " />
              </div>
            </div>
          <p className="text-gray-400 mb-8 leading-relaxed text-md">
            Driving a cleaner and smarter Sri Lanka through intelligent waste management and community-driven innovation.
             Our platform empowers local governments and citizens to work together for a sustainable future, one city at a time.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="group w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-[#159d9d] transition-all duration-300 transform hover:scale-110">
              <Facebook className="w-6 h-6 group-hover:text-white" />
            </a>
            <a href="#" className="group w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-gradient-to-r hover:from-[#11a37f] hover:to-[#159d9d] transition-all duration-300 transform hover:scale-110">
              <Instagram className="w-6 h-6 group-hover:text-white" />
            </a>
            <a href="#" className="group w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-[#11a37f] transition-all duration-300 transform hover:scale-110">
              <Linkedin className="w-6 h-6 group-hover:text-white" />
            </a>
            <a href="#" className="group w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-gray-700 transition-all duration-300 transform hover:scale-110">
              <Github className="w-6 h-6 group-hover:text-white" />
            </a>
          </div>
         </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Platform</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-[#11a37f] transition-colors duration-300 flex items-center space-x-2"><ArrowRight className="w-4 h-4" /><span>Home</span></a></li>
              <li><a href="#" className="hover:text-[#11a37f] transition-colors duration-300 flex items-center space-x-2"><ArrowRight className="w-4 h-4" /><span>Report Waste</span></a></li>
              <li><a href="#" className="hover:text-[#11a37f] transition-colors duration-300 flex items-center space-x-2"><ArrowRight className="w-4 h-4" /><span>Marketplace</span></a></li>
              <li><a href="#" className="hover:text-[#11a37f] transition-colors duration-300 flex items-center space-x-2"><ArrowRight className="w-4 h-4" /><span>About Us</span></a></li>
              <li><a href="#" className="hover:text-[#11a37f] transition-colors duration-300 flex items-center space-x-2"><ArrowRight className="w-4 h-4" /><span>Contact</span></a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Company</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-[#159d9d] transition-colors duration-300 flex items-center space-x-2"><ArrowRight className="w-4 h-4" /><span>About Us</span></a></li>
              <li><a href="#" className="hover:text-[#159d9d] transition-colors duration-300 flex items-center space-x-2"><ArrowRight className="w-4 h-4" /><span>Our Team</span></a></li>
              <li><a href="#" className="hover:text-[#159d9d] transition-colors duration-300 flex items-center space-x-2"><ArrowRight className="w-4 h-4" /><span>Careers</span></a></li>
              <li><a href="#" className="hover:text-[#159d9d] transition-colors duration-300 flex items-center space-x-2"><ArrowRight className="w-4 h-4" /><span>Press Kit</span></a></li>
              <li><a href="#" className="hover:text-[#159d9d] transition-colors duration-300 flex items-center space-x-2"><ArrowRight className="w-4 h-4" /><span>Partnerships</span></a></li>
            </ul>
          </div>
        
            <div className="mt-1">
              <h4 className="text-lg font-semibold mb-4 text-white">Contact Info</h4>
              <div className="text-gray-400 space-y-2">
                <p className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>info.echosmart@gmail.com</span>
                </p>
                <p className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>+94 76 186 9668</span>
                  
                </p>
                <p className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>No. 36 De Kretser Pl, Colombo 00400</span>
                </p>
              </div>
            </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0">
              &copy; 2025 Echo Smart. All rights reserved. Built with <RiHeart2Fill className="inline text-red-500" /> for a cleaner Sri Lanka.
            </p>
            <div className="flex items-center space-x-6 text-gray-400">
              <span className="flex items-center space-x-2">
                <Shield className="w-4 h-4" />
                <span>SOC 2 Certified</span>
              </span>
              <span className="flex items-center space-x-2">
                <Leaf className="w-4 h-4" />
                <span>Carbon Neutral</span>
              </span>
              <span className="flex items-center space-x-2">
                <Award className="w-4 h-4" />
                <span>B Corp Certified</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;