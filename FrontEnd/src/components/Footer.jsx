import React from 'react'
import { Link } from 'react-router-dom'
import './CSS/Footer.css'

const Footer = () => {
  return (
    <div className='outerFooter'>
        <div className='Footer'>
            <div className='FooterContent'>
                <div className='FooterSection'>
                    <h3>About Urban Feast</h3>
                        <ul>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/">Our Menu</Link></li>
                            <li><Link to="/cart">Cart</Link></li>
                        </ul>
                </div>
                
                <div className='FooterSection'>
                    <h3>Quick Links</h3>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/">Menu</Link></li>
                        <li><Link to="/login">Login / Signup</Link></li>
                        </ul>
                </div>
                
                
                <div className='FooterSection'>
                    <h3>Follow Us</h3>
                    <div className='SocialIcons'>
                        <a href="https://github.com/bhumikanaga/Voice_based_food_orderning_system" target="_blank" rel="noopener noreferrer">GH</a>
                        <a href="https://www.linkedin.com/in/bhumika-naga-a-772862352?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer">LI</a>
                        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=bhumikanagaa@gmail.com" target="_blank">
  Email
</a>
                    </div>
                </div>
            </div>
            
            <div className='FooterBottom'>
                <p>&copy; 2026  UrbanFeast . All rights reserved. | Designed with ❤️ for food lovers</p>
            </div>
        </div>
    </div>
  )
}

export default Footer