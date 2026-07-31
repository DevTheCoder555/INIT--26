import React from 'react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">Init 26</div>
        <nav className="footer__links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="#contact">Contact Us</a>
        </nav>
        <div className="footer__copy">
          &copy; 2026 Init Summit. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
