import React from 'react';
import '../styles/Pages/about.css';
import { Container } from 'react-bootstrap';
import Footer from '../components/Footer'; 
import Navbar from '../components/Navbar';

const AboutUs: React.FC = () => {
  return (
    <>
    <Navbar />
      <Container className="about-us">
        <section className="story">
          <h1>About us</h1>
          
          <div className="story-content">
            <p>
              We are a team of passionate undergraduate software engineering students dedicated to
              creating a cleaner, greener Sri Lanka. Our Smart Waste Management and Reporting System
              aims to revolutionize waste handling across the island by tackling pressing challenges,
              including growing waste management issues in cities, inefficient collection routes that 
              drive up costs and pollution, the lack of real-time reporting for illegal dumping, and limited 
              public engagement in maintaining clean communities. Our solution is an integrated digital platform
              featuring optimized collection route planning, a public
              reporting portal for waste issues, data analytics for municipal authorities, and citizen engagement 
              tools-all working together to transform waste management and foster a cleaner, more sustainable Sri Lanka.
            </p>
          </div>
        </section>

        {/* Leaderboard */}

        <div className="section-divider"></div>
        <section className="team">
          <h2>Our Developer Team</h2>
          <p className="team-sub">Meet the talented individuals who are driving EcoSmart's mission forward.</p>
          
          <div className="team-members">
            <div className="team-member">
              <img src="./src/assets/PM.jpg" alt="Michael Chen" className="member-image"/>
              <h3>Manaw Kandappa</h3>
              <p className="member-title">Project Manager</p>
              <p className="member-bio">
                With over 15 years of experience in environmental engineering, Sarah founded 
                EcoSmart with a vision to revolutionize waste management through technology.
              </p>
            </div>
            
            <div className="team-member">
              <img src="./src/assets/system.jpg" alt="Thalha" className="member-image"/>
              <h3>Mohammad Thalha</h3>
              <p className="member-title">System Analysis</p>
              <p className="member-bio">
                Michael leads our technology team, bringing expertise in IoT, machine learning, 
                and software development to create our cutting-edge waste management platform.
              </p>
            </div>
            
            <div className="team-member">
              <img src="./src/assets/UiUx.png" alt="Jayod" className="member-image"/>
              <h3>Jayod Silva</h3>
              <p className="member-title">UI/UX & Frontend Dev</p>
              <p className="member-bio">
                Olivia oversees the implementation of our solutions, ensuring seamless integration
                with client operations and maximizing efficiency gains.
              </p>
            </div>
            
            <div className="team-member">
              <img src="./src/assets/BE.jpeg" alt="Irshad" className="member-image"/>
              <h3>Mubeenul Irshad</h3>
              <p className="member-title">Backend Dev</p>
              <p className="member-bio">
                David ensures our solutions deliver meaningful environmental impact, helping clients
                achieve their sustainability goals through smart waste management.
              </p>
            </div>

            <div className="team-member">
              <img src="./src/assets/qa.jpg" alt="Nethmi" className="member-image"/>
              <h3>Nethmi Dewmini</h3>
              <p className="member-title">Q/A Engineer</p>
              <p className="member-bio">
                David ensures our solutions deliver meaningful environmental impact, helping clients achieve
                their sustainability goals through smart waste management.
              </p>
            </div>
          </div>
        </section>
      </Container>
      <Footer />
    </>
  );
};

export default AboutUs;