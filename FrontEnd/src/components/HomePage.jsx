import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './CSS/Hero.css'
import ItemsPage from './ItemsPage';

const HomePage = () => {
  useEffect(() => {
    const particles = document.createElement('div');
    particles.className = 'particles';
    
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 10 + 's';
      particle.style.animationDuration = 10 + Math.random() * 10 + 's';
      particles.appendChild(particle);
    }
    
    document.querySelector('.outerHero').appendChild(particles);
    
    return () => {
      if (particles.parentNode) {
        particles.remove();
      }
    };
  }, []);

  return (
    <>
        <div className='outerHero'>
            <div className='Hero'>
                <div className='HeroContent'>
                    <h1>
                        <span className='line'>CRAVE</span>
                        <span className='line'>
                            <span className='gradient-text'>ORDER</span>
                        </span>
                        <span className='line'>ENJOY</span>
                    </h1>
                    <p>Craving something special? Explore, order, and enjoy your favorite meals — delivered hot, fresh, right to your door in minutes.</p>
                    <div className='HeroButtons'>
                        <a href="#items">
                            <button className='HeroButtonPrimary'>ORDER NOW →</button>
                        </a>
                        <Link to="/about">
                            <button className='HeroButton'>LEARN MORE</button>
                        </Link>
                    </div>
                    

                    <div className='HeroFeatures'>
                        <div className='feature-item'>
                            <span className='feature-number'>200+</span>
                            <span className='feature-label'>Restaurants</span>
                        </div>
                        <div className='feature-item'>
                            <span className='feature-number'>25min</span>
                            <span className='feature-label'>Delivery</span>
                        </div>
                        <div className='feature-item'>
                            <span className='feature-number'>10k+</span>
                            <span className='feature-label'>Happy Customers</span>
                        </div>
                    </div>
                </div>
                <div className='HeroImage'>
                    <div className='blob-1'></div>
                    <div className='blob-2'></div>
                    <div className="logo-wrapper">
                    <div class="blob"></div>
                    <div class="logo-card">
                    <img src="/UrbanFeast.png" alt="Delicious Food" />
                    </div>
                    </div>
                    <div className="floating-card card1">
                    <span>⭐</span> 4.8 Rating
                    </div>

                    <div className="floating-card card2">
                    <span>🚚</span> Fast Delivery
                    </div>

                    <div className="floating-card card3">
                    <span>🍕</span> Fresh & Hot
                    </div>

                    <div className="floating-card card4">
                    <span>🟩</span> Pure Veg
                    </div>
                </div>
            </div>
        </div>
        <ItemsPage/>
        
    </>

  )
}

export default HomePage