import { useEffect } from 'react';
import { 
  Leaf, 
  MapPin, 
  Coins, 
  Users, 
  Target, 
  Award, 
  Mail,
  Star,
  CheckCircle,
  TrendingUp,
  Globe,
  Shield,
  Heart,
  Twitter,
  Linkedin,
  Zap,
  BarChart3,
  Smartphone,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Footer from '../components/Footer';

function App() {

  useEffect(() => {
 
    
    const handleScroll = () => {
      const sections = ['hero', 'about', 'how-it-works', 'rewards', 'team', 'achievements', 'timeline', 'roadmap', 'feedback'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);




  const teamMembers = [
    {
      name: "Manaw Candappa",
      role: "Project Manager",
      bio: "Environmental engineer with 10+ years in sustainability tech. Led multiple green initiatives across Fortune 500 companies.",
      image: "./src/assets/PM.jpg",
      expertise: "Undergraduate Software Engineering Student"
    },
    {
      name: "Jayod Silva",
      role: "UI/UX & Frontend Developer",
      bio: "Former Google engineer specializing in mapping technologies. Expert in AI and machine learning applications.",
      image: "./src/assets/UiUx.png",
      expertise: "Undergraduate Software Engineering Student"
    },
    {
      name: "Mubeenul Irshad",
      role: "Backend Developer",
      bio: "UX expert focused on creating intuitive environmental solutions. Former design lead at Apple and Tesla.",
      image: "./src/assets/BE.jpeg",
      expertise: "Undergraduate Software Engineering Student"
    },
    {
      name: "Mohommad Talha",
      role: "System Analyst",
      bio: "Full-stack developer passionate about clean technology. Built scalable systems for environmental monitoring.",
      image: "./src/assets/system.jpg",
      expertise: "Undergraduate Software Engineering Student"
    },
    {
      name: "Nethmi Dewmini",
      role: "Q/A Engineer",
      bio: "PhD in Environmental Data Analytics. Specializes in waste pattern recognition and predictive modeling.",
      image: "./src/assets/qa.jpg",
      expertise: "Undergraduate Software Engineering Student"
    },
  ];

  const timelineEvents = [
    { 
      "year": "2024", 
      "title": "Project Planning & Proposal", 
      "description": "As final-year students, we began by identifying a real-world problem inefficient waste management. We brainstormed ideas and proposed Echo Smart - a tech-based platform to encourage responsible waste reporting through gamification.",
      "milestone": "Final Project Proposal Submitted"
    },
    { 
      "year": "2024", 
      "title": "Project Development Begins", 
      "description": "After proposal approval, we started developing the system using Typescript, Vite, React.js, Node.js, and Supabase. We worked in sprints, focusing on user registration, reporting features, and database integration.",
      "milestone": "Backend & Frontend Setup Completed"
    },
    { 
      "year": "2025", 
      "title": "1st Milestone - MVP Launch", 
      "description": "We completed the core features like image-based reporting, geo-tagging, and user dashboards. The MVP was tested with peers for feedback and usability improvements.",
      "milestone": "MVP Demonstration & Peer Testing"
    },
    { 
      "year": "2025", 
      "title": "2nd Milestone - Advanced Features", 
      "description": "We integrated the EcoToken system, leaderboard, and admin dashboard. Focus shifted to improving UI/UX and implementing incentive mechanisms to increase engagement.",
      "milestone": "Token System & Leaderboard Finalized"
    },
    { 
      "year": "2025", 
      "title": "Final Submission & Presentation", 
      "description": "We wrapped up all testing, documentation, and UI polish. The project was successfully submitted and presented to our faculty as part of the final year evaluation.",
      "milestone": "Final Project Submission & Viva"
    }
  ];

  const roadmapItems = [
    { 
      quarter: "Q2 2025", 
      title: "Advanced AI Analytics", 
      description: "Machine learning algorithms for waste pattern prediction and optimal collection route planning",
      status: "in-progress",
      features: ["Predictive Analytics", "Route Optimization", "Pattern Recognition"]
    },
    { 
      quarter: "Q3 2025", 
      title: "Mobile App 2.0", 
      description: "Complete redesign with enhanced UX, offline capabilities, and augmented reality features",
      status: "planned",
      features: ["AR Integration", "Offline Mode", "Enhanced UI/UX"]
    },
    { 
      quarter: "Q4 2025", 
      title: "IoT Smart Bins", 
      description: "Integration with smart waste bins featuring sensors for automatic monitoring and reporting",
      status: "planned",
      features: ["Smart Sensors", "Auto-Reporting", "Fill-Level Monitoring"]
    },
    { 
      quarter: "Q1 2026", 
      title: "Blockchain Integration", 
      description: "Decentralized token system with blockchain technology for transparent and secure rewards",
      status: "research",
      features: ["Blockchain Tokens", "Smart Contracts", "Decentralized Marketplace"]
    }
  ];

  return (
    <>
    <Navbar />

    <Hero />


      {/* Features Section */}
      <section id="features" className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-64 h-64 bg-[#11a37f]/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#159d9d]/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Powerful Features</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#11a37f] to-[#159d9d] mx-auto mb-6 rounded-full"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Advanced technology meets environmental action in our comprehensive waste management platform
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#11a37f] to-[#159d9d] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Smartphone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Smart Waste Reporting</h3>
              <p className="text-gray-600 text-center mb-6">
                Users can report waste by selecting the location on a map, Uploading a photo and choosing the type of waste
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#11a37f]" />
                  <span className="text-sm text-gray-600">Real-time Tracking</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#11a37f]" />
                  <span className="text-sm text-gray-600">GPS precision mapping</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#11a37f]" />
                  <span className="text-sm text-gray-600">Photo verification</span>
                </div>
              </div>
            </div>

            <div className="group bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#159d9d] to-[#11a37f] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Coins className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">EcoToken Rewards</h3>
              <p className="text-gray-600 text-center mb-6">
                Users can earn tokens for valid Waste reports. they can check their balance and redeem tokens for rewards.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#159d9d]" />
                  <span className="text-sm text-gray-600">Echo tokens</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#159d9d]" />
                  <span className="text-sm text-gray-600">Sustainable marketplace</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#159d9d]" />
                  <span className="text-sm text-gray-600">Instant rewards</span>
                </div>
              </div>
            </div>

            <div className="group bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#11a37f] to-[#159d9d] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Impact Analytics</h3>
              <p className="text-gray-600 text-center mb-6">
                Track community impact with detailed analytics, progress metrics, and environmental insights
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#11a37f]" />
                  <span className="text-sm text-gray-600">Real-time dashboards</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#11a37f]" />
                  <span className="text-sm text-gray-600">Impact tracking</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#11a37f]" />
                  <span className="text-sm text-gray-600">Progress reports</span>
                </div>
              </div>
            </div>
          </div>   
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-gray-50 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#11a37f]/3 via-transparent to-[#159d9d]/3 opacity-30"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">How Echo Smart Works</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#11a37f] to-[#159d9d] mx-auto mb-6 rounded-full"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our intelligent ecosystem transforms waste reporting into an engaging, rewarding experience
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="group text-center relative">
              <div className="w-24 h-24 bg-gradient-to-br from-[#11a37f] to-[#159d9d] rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-2xl">
                <MapPin className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Smart Detection & Reporting</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Users discover waste issues and report them through our Web application. Our system categorizes waste types and pins locations with precision GPS mapping with geotag.
              </p>
              <div className="space-y-2 text-sm ml-24 text-[#11a37f] font-medium">
                <div className="flex items-center  space-x-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>User-friendly system</span>
                </div>
                <div className="flex items-center  space-x-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Real-time GPS tracking</span>
                </div>
                <div className="flex items-center  space-x-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Photo verification</span>
                </div>
              </div>
            </div>
            
            <div className="group text-center relative">
              <div className="w-24 h-24 bg-gradient-to-br from-[#159d9d] to-[#11a37f] rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-2xl">
                <Shield className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Verification</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our moderators verify each report for accuracy. The system prioritizes cleanup efforts based on environmental impact, location sensitivity, and community health factors.
              </p>
              <div className="space-y-2 text-sm ml-24 text-[#159d9d] font-medium">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Multi-layer verification</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Priority-based routing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Community moderation</span>
                </div>
              </div>
            </div>
            
            <div className="group text-center relative">
              <div className="w-24 h-24 bg-gradient-to-br from-[#11a37f] to-[#159d9d] rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-2xl">
                <Coins className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Reward & Impact</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Verified reports earn EcoTokens that can be redeemed in our sustainable marketplace. Users track their environmental impact through detailed analytics and compete in community challenges.
              </p>
              <div className="space-y-2 text-sm ml-24 text-[#11a37f] font-medium">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Echo Friendly tokens</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Sustainable marketplace</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Impact tracking dashboard</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Interactive Mapping Demo */}
          <div className="bg-gradient-to-r from-[#11a37f] to-[#159d9d] rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Real-Time Interactive Mapping</h3>
                <p className="text-gray-100 mb-8 leading-relaxed text-lg">
                  Our advanced mapping system provides live visualization of waste reports, cleanup progress, and community impact. 
                  Every pin tells a story of environmental action, creating a comprehensive view of urban waste management.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 text-white">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <span className="text-lg">Live updates and push notifications</span>
                  </div>
                  <div className="flex items-center space-x-4 text-white">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <span className="text-lg">Community-driven verification network</span>
                  </div>
                  <div className="flex items-center space-x-4 text-white">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <span className="text-lg">Predictive cleanup route optimization</span>
                  </div>
                </div>
              </div>
              <div className="relative group">
                <div className="absolute -inset-2 bg-white/20 rounded-2xl blur opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
                <img 
                  src="https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Smart mapping technology interface"
                  className="relative w-full h-80 object-cover rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 rounded-2xl"></div>
                
                {/* Floating UI Elements */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg shadow-lg">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-gray-800">Live Tracking</span>
                  </div>
                </div>
                
                <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg shadow-lg">
                  <div className="text-sm font-bold text-[#11a37f]">+25 Reports</div>
                  <div className="text-xs text-gray-600">Last 24h</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#11a37f]/3 via-transparent to-[#159d9d]/3 opacity-30"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 transform transition-all duration-1000 hover:scale-105">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About Echo Smart</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#11a37f] to-[#159d9d] mx-auto mb-6 rounded-full"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're pioneering the future of environmental stewardship through cutting-edge technology and community empowerment
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="group bg-white p-8 rounded-3xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#11a37f] to-[#159d9d] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg">
                  To revolutionize global waste management by empowering communities with intelligent reporting tools, 
                  fostering environmental responsibility, and creating sustainable reward systems that drive meaningful change.
                </p>
                <div className="mt-4 flex items-center text-[#11a37f] font-medium">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  <span>Serving 150+ cities worldwide</span>
                </div>
              </div>
              
              <div className="group bg-white p-8 rounded-3xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#159d9d] to-[#11a37f] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Globe className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg">
                  A world where every piece of waste is intelligently managed, every environmental action is rewarded, 
                  and every citizen becomes an active participant in creating cleaner, more sustainable communities.
                </p>
                <div className="mt-4 flex items-center text-[#11a37f] font-medium">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  <span>Building tomorrow's clean cities</span>
                </div>
              </div>
              
              <div className="group bg-white p-8 rounded-3xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#11a37f] via-[#159d9d] to-[#11a37f] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Our Values</h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Innovation, sustainability, transparency, and community collaboration guide every decision we make. 
                  We believe in the power of technology to create positive environmental impact at scale.
                </p>
                <div className="mt-4 flex items-center text-[#11a37f] font-medium">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  <span>Trusted by 50K+ users globally</span>
                </div>
              </div>
            </div>
            
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#11a37f] to-[#159d9d] rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
              <img 
                src="https://images.pexels.com/photos/3850512/pexels-photo-3850512.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Environmental sustainability and technology"
                className="relative w-full h-[500px] object-cover rounded-3xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#11a37f]/20 via-transparent to-transparent rounded-3xl"></div>
              
              {/* Floating Stats */}
              <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg">
                <div className="text-2xl font-bold text-[#11a37f]">99.9%</div>
                <div className="text-sm text-gray-600">System Uptime</div>
              </div>
              
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg">
                <div className="text-2xl font-bold text-[#159d9d]">24/7</div>
                <div className="text-sm text-gray-600">Global Support</div>
              </div>
            </div>
          </div>

          {/* Company Goals */}
          <div className="mt-20">
            <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Strategic Goals</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="group text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-[#11a37f] to-[#159d9d] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">1M+ Active Users</h4>
                <p className="text-gray-600">Reach one million active environmental champions by 2026</p>
                <div className="mt-4 bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-[#11a37f] to-[#159d9d] h-2 rounded-full" style={{ width: '5%' }}></div>
                </div>
                <div className="text-sm text-gray-500 mt-2">5% Complete</div>
              </div>

              <div className="group text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-[#159d9d] to-[#11a37f] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">500+ Cities</h4>
                <p className="text-gray-600">Expand to 500 cities across 50 countries worldwide</p>
                <div className="mt-4 bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-[#159d9d] to-[#11a37f] h-2 rounded-full" style={{ width: '30%' }}></div>
                </div>
                <div className="text-sm text-gray-500 mt-2">30% Complete</div>
              </div>

              <div className="group text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-[#11a37f] via-[#159d9d] to-[#11a37f] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Leaf className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">Carbon Neutral</h4>
                <p className="text-gray-600">Achieve carbon neutrality across all operations by 2025</p>
                <div className="mt-4 bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-[#11a37f] to-[#159d9d] h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
                <div className="text-sm text-gray-500 mt-2">75% Complete</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rewards System */}
      <section id="rewards" className="py-20 bg-gray-50 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#11a37f]/3 via-transparent to-[#159d9d]/3 opacity-50"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">EcoToken Rewards Ecosystem</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#11a37f] to-[#159d9d] mx-auto mb-6 rounded-full"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transform environmental action into tangible rewards through our innovative blockchain-based token system
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-8">
              <div className="group flex items-start space-x-6 p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-[#11a37f] to-[#159d9d] rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Coins className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Earn EcoTokens</h3>
                  <p className="text-gray-600 mb-4">
                    Receive blockchain-verified tokens for every environmental action. High-impact reports, community engagement, 
                    and consistent participation unlock bonus multipliers and exclusive rewards.
                  </p>
                  <div className="flex items-center text-[#11a37f] font-medium">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    <span>Up to 5x multiplier for top contributors</span>
                  </div>
                </div>
              </div>
              
              <div className="group flex items-start space-x-6 p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-[#159d9d] to-[#11a37f] rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Sustainable Marketplace</h3>
                  <p className="text-gray-600 mb-4">
                    Redeem tokens for eco-friendly products, carbon offset credits, renewable energy vouchers, 
                    and exclusive experiences from our network of sustainable partners.
                  </p>
                  <div className="flex items-center text-[#159d9d] font-medium">
                    <Globe className="w-4 h-4 mr-2" />
                    <span>500+ sustainable brands available</span>
                  </div>
                </div>
              </div>
              
              <div className="group flex items-start space-x-6 p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-[#11a37f] via-[#159d9d] to-[#11a37f] rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Level Up & Compete</h3>
                  <p className="text-gray-600 mb-4">
                    Build your environmental reputation through our gamified system. Unlock achievements, 
                    compete in community challenges, and become a certified Environmental Champion.
                  </p>
                  <div className="flex items-center text-[#11a37f] font-medium">
                    <Star className="w-4 h-4 mr-2" />
                    <span>10 achievement levels to unlock</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#11a37f]/10 to-[#159d9d]/10 rounded-full -translate-y-16 translate-x-16"></div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8 relative z-10">Token Earning Structure</h3>
              <div className="space-y-4 relative z-10">
                <div className="group flex justify-between items-center p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl hover:from-[#11a37f]/5 hover:to-[#159d9d]/5 transition-all duration-300">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-medium text-gray-900">Basic Report</span>
                  </div>
                  <span className="text-[#11a37f] font-bold text-lg">+10 tokens</span>
                </div>
                <div className="group flex justify-between items-center p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl hover:from-[#11a37f]/5 hover:to-[#159d9d]/5 transition-all duration-300">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-medium text-gray-900">Verified Report</span>
                  </div>
                  <span className="text-[#11a37f] font-bold text-lg">+25 tokens</span>
                </div>
                <div className="group flex justify-between items-center p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl hover:from-[#11a37f]/5 hover:to-[#159d9d]/5 transition-all duration-300">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                      <Zap className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-medium text-gray-900">High Priority</span>
                  </div>
                  <span className="text-[#11a37f] font-bold text-lg">+50 tokens</span>
                </div>
                <div className="group flex justify-between items-center p-4 bg-gradient-to-r from-[#11a37f] to-[#159d9d] rounded-xl shadow-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                      <Heart className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-medium text-white">Community Impact</span>
                  </div>
                  <span className="text-white font-bold text-lg">+100 tokens</span>
                </div>
                <div className="group flex justify-between items-center p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl shadow-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                      <Award className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-medium text-white">Champion Bonus</span>
                  </div>
                  <span className="text-white font-bold text-lg">+250 tokens</span>
                </div>
              </div>
              
              <div className="mt-8 p-4 bg-gradient-to-r from-[#11a37f]/10 to-[#159d9d]/10 rounded-xl">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">Monthly Bonus Pool</span>
                  <span className="text-2xl font-bold bg-gradient-to-r from-[#11a37f] to-[#159d9d] bg-clip-text text-transparent">10,000 tokens</span>
                </div>
                <p className="text-sm text-gray-600 mt-2">Distributed among top contributors each month</p>
              </div>
            </div>
          </div>

          {/* Marketplace Preview */}
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">Sustainable Marketplace Highlights</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="group text-center p-6 bg-gray-50 rounded-2xl hover:bg-gradient-to-br hover:from-[#11a37f]/5 hover:to-[#159d9d]/5 transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Leaf className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Eco Products</h4>
                <p className="text-sm text-gray-600">Sustainable goods from verified green brands</p>
                <div className="text-[#11a37f] font-bold mt-2">From 50 tokens</div>
              </div>

              <div className="group text-center p-6 bg-gray-50 rounded-2xl hover:bg-gradient-to-br hover:from-[#11a37f]/5 hover:to-[#159d9d]/5 transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Carbon Offsets</h4>
                <p className="text-sm text-gray-600">Verified carbon offset credits and certificates</p>
                <div className="text-[#11a37f] font-bold mt-2">From 100 tokens</div>
              </div>

              <div className="group text-center p-6 bg-gray-50 rounded-2xl hover:bg-gradient-to-br hover:from-[#11a37f]/5 hover:to-[#159d9d]/5 transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Energy Credits</h4>
                <p className="text-sm text-gray-600">Renewable energy vouchers and solar credits</p>
                <div className="text-[#11a37f] font-bold mt-2">From 200 tokens</div>
              </div>

              <div className="group text-center p-6 bg-gray-50 rounded-2xl hover:bg-gradient-to-br hover:from-[#11a37f]/5 hover:to-[#159d9d]/5 transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Experiences</h4>
                <p className="text-sm text-gray-600">Eco-tours, workshops, and exclusive events</p>
                <div className="text-[#11a37f] font-bold mt-2">From 500 tokens</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-72 h-72 bg-[#11a37f]/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#159d9d]/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Meet Our Visionary Team</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#11a37f] to-[#159d9d] mx-auto mb-6 rounded-full"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              World-class experts in environmental technology, AI, and sustainable innovation working together for a cleaner future
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="group text-center bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 border border-gray-100">
                <div className="relative mb-6">
                  <div className="absolute -inset-2 bg-white rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                  <img 
                    src={member.image}
                    alt={member.name}
                    className="relative w-32 h-32 mx-auto rounded-full object-cover shadow-xl group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-r from-[#11a37f] to-[#159d9d] rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-[#11a37f] font-semibold mb-2">{member.role}</p>
                <p className="text-sm text-gray-500 mb-4 font-medium">{member.expertise}</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{member.bio}</p>
                
                {/* Social Links */}
                <div className="flex justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a href="#" className="w-8 h-8 bg-[#11a37f] rounded-full flex items-center justify-center hover:bg-[#159d9d] transition-colors duration-300">
                    <Linkedin className="w-4 h-4 text-white" />
                  </a>
                  <a href="#" className="w-8 h-8 bg-[#159d9d] rounded-full flex items-center justify-center hover:bg-[#11a37f] transition-colors duration-300">
                    <Twitter className="w-4 h-4 text-white" />
                  </a>
                  <a href="#" className="w-8 h-8 bg-gradient-to-r from-[#11a37f] to-[#159d9d] rounded-full flex items-center justify-center">
                    <Mail className="w-4 h-4 text-white" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" className="py-20 bg-gray-50 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#11a37f]/3 via-transparent to-[#159d9d]/3 opacity-30"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Innovation Journey</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#11a37f] to-[#159d9d] mx-auto mb-6 rounded-full"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Key milestones that shaped our mission to revolutionize global waste management through technology
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#11a37f] via-[#159d9d] to-[#11a37f] rounded-full shadow-lg"></div>
            
            <div className="space-y-16">
              {timelineEvents.map((event, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} group`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                    <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 group-hover:shadow-2xl transition-all duration-500 transform group-hover:-translate-y-2">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`text-2xl font-bold bg-gradient-to-r from-[#11a37f] to-[#159d9d] bg-clip-text text-transparent ${index % 2 === 0 ? 'order-2' : 'order-1'}`}>
                          {event.year}
                        </div>
                        <div className={`px-3 py-1 bg-gradient-to-r from-[#11a37f] to-[#159d9d] text-white text-sm font-medium rounded-full ${index % 2 === 0 ? 'order-1' : 'order-2'}`}>
                          {event.milestone}
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{event.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{event.description}</p>
                    </div>
                  </div>
                  
                  <div className="relative z-10">
                    <div className="w-8 h-8 bg-gradient-to-br from-[#11a37f] to-[#159d9d] rounded-full border-4 border-white shadow-xl group-hover:scale-125 transition-transform duration-300"></div>
                    <div className="absolute inset-0 w-8 h-8 bg-gradient-to-br from-[#11a37f] to-[#159d9d] rounded-full animate-ping opacity-20"></div>
                  </div>
                  
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Future Vision */}
          <div className="mt-20 text-center">
            <div className="bg-gradient-to-r from-[#11a37f] to-[#159d9d] rounded-3xl p-8 shadow-2xl">
              <h3 className="text-3xl font-bold text-white mb-4">The Journey Continues</h3>
              <p className="text-xl text-gray-100 max-w-2xl mx-auto">
                We're just getting started. Our vision extends far beyond today's achievements as we work toward a sustainable future for all.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-[#11a37f]/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#159d9d]/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Innovation Roadmap</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#11a37f] to-[#159d9d] mx-auto mb-6 rounded-full"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cutting-edge features and breakthrough innovations coming to Echo Smart's environmental platform
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {roadmapItems.map((item, index) => (
              <div key={index} className="group bg-gray-50 p-8 rounded-3xl border border-gray-200 hover:shadow-2xl hover:bg-white transition-all duration-500 transform hover:-translate-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#11a37f]/10 to-[#159d9d]/10 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500"></div>
                
                <div className="flex items-center justify-between mb-6 relative z-10">
                  <span className="text-2xl font-bold bg-gradient-to-r from-[#11a37f] to-[#159d9d] bg-clip-text text-transparent">{item.quarter}</span>
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    item.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' :
                    item.status === 'planned' ? 'bg-blue-100 text-blue-800 border border-blue-200' :
                    'bg-gray-100 text-gray-800 border border-gray-200'
                  }`}>
                    {item.status === 'in-progress' ? '🚀 In Progress' :
                     item.status === 'planned' ? '📋 Planned' : '🔬 Research'}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4 relative z-10">{item.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed relative z-10">{item.description}</p>
                
                <div className="space-y-2 relative z-10">
                  <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                  {item.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-gradient-to-r from-[#11a37f] to-[#159d9d] rounded-full"></div>
                      <span className="text-gray-600 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
                
                {/* Progress Bar */}
                <div className="mt-6 relative z-10">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Development Progress</span>
                    <span>
                      {item.status === 'in-progress' ? '65%' :
                       item.status === 'planned' ? '15%' : '5%'}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-[#11a37f] to-[#159d9d] h-2 rounded-full transition-all duration-1000"
                      style={{ 
                        width: item.status === 'in-progress' ? '65%' :
                               item.status === 'planned' ? '15%' : '5%'
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Innovation Labs */}
          <div className="mt-16 bg-gradient-to-r from-[#11a37f] to-[#159d9d] rounded-3xl p-8 shadow-2xl">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-white mb-4">Echo Smart Innovation Labs</h3>
              <p className="text-xl text-gray-100 mb-8 max-w-3xl mx-auto">
                Our dedicated R&D facility is constantly exploring breakthrough technologies in AI, blockchain, IoT, and environmental science to stay ahead of tomorrow's challenges.
              </p>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-white font-semibold">AI Research</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-white font-semibold">Blockchain Dev</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-white font-semibold">IoT Integration</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Leaf className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-white font-semibold">Green Tech</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>

  );
}

export default App;