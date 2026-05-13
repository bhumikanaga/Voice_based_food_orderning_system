import React from 'react'
import './CSS/About.css'

const AboutPage = () => {
  return (
    <div className="about-container">
      <div className="about-header">
        <h1>About Urban Feast</h1>
        <p>Urban Feast | Your go-to destination for exploring flavors and ordering fresh meals with the power of your voice — delivered in minutes</p>
      </div>

      <div className="about-content">
        <div className="highlight-section">
          <div className="highlight-badge">🎙️ VOICE-POWERED ORDERING</div>
          <h2 className="highlight-title">Speak Your Order, We Deliver</h2>
          <p className="highlight-description">
            Urban Feast introduces a smarter way to order food through voice interaction.
            Our intelligent voice-powered system enables you to explore menus, place orders, and enjoy a seamless and efficient experience.
            Speak your cravings, and enjoy seamless ordering and delivery.
          </p>
          <div className="voice-features">
            <div className="voice-feature">
              <span className="voice-icon">🎤</span>
              <span>Hands-free ordering</span>
            </div>
            <div className="voice-feature">
              <span className="voice-icon">🗣️</span>
              <span>Multi-language support</span>
            </div>
            <div className="voice-feature">
              <span className="voice-icon">⚡</span>
              <span>Instant voice recognition</span>
            </div>
            <div className="voice-feature">
              <span className="voice-icon">🔊</span>
              <span>Voice confirmation</span>
            </div>
          </div>
        </div>

        <div className="about-section">
          <h2>Our Story</h2>
          <p>
            EchoEats was born from a simple idea: everyone deserves access to delicious, 
            high-quality food delivered fast and fresh. What started as a small kitchen 
            in 2020 has now grown into a trusted food delivery platform connecting 
            customers with the best restaurants in town.
          </p>
        </div>

        <div className="about-section">
          <h2>Our Mission</h2>
          <p>
            To bring restaurant-quality meals to your doorstep with unprecedented speed 
            and care. We believe that great food has the power to bring people together 
            and make every moment special.
          </p>
        </div>

        <div className="team-section">
          <h2>Meet Our Team</h2>
          <div className="team-grid">
            <div className="team-card lead">
              <div className="team-icon">👨‍💻</div>
              <h3>Bhumika Naga</h3>
              <p className="team-role">Full Stack Developer</p>
              <p className="team-dept">Information Science Engineering - 4th Year</p>
             
              <p className="team-desc">
                Leading the development of UrbanFeast with expertise in both frontend and backend technologies.
                Implemented the voice recognition system and full stack architecture.
              </p>
            </div>

           

            
          </div>
        </div>

        <div className="stats-section">
          <div className="stat-item">
            <h3>500+</h3>
            <p>Restaurant Partners</p>
          </div>
          <div className="stat-item">
            <h3>50k+</h3>
            <p>Happy Customers</p>
          </div>
          <div className="stat-item">
            <h3>20min</h3>
            <p>Avg. Delivery Time</p>
          </div>
          <div className="stat-item">
            <h3>4.8★</h3>
            <p>Customer Rating</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutPage