import React from 'react'

const Footer = () => {
  return (
    <footer className="footer">
        <div className="footer-content">
            <div className="footer-section">
                <h4>Noticer</h4>
                <p>Your campus notice board solution</p>
            </div>
            <div className="footer-section">
                <h4>Quick Links</h4>
                <a href="/">Home</a>
                <a href="/me">Profile</a>
            </div>
            <div className="footer-section">
                <h4>Contact</h4>
                <p>© 2024 Noticer. All rights reserved.</p>
            </div>
        </div>
    </footer>
  )
}

export default Footer