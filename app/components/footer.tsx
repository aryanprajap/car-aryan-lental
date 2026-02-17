import Link from "next/link"

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <div className="footer-column">
            <div className="footer-logo">
              <h2>
                Bharat<span>Rentals</span>
              </h2>
            </div>
            <p>
              Your trusted partner for premium car rentals across India. Experience the ultimate in mobility solutions
              with our diverse fleet and exceptional service.
            </p>
            <div className="social-icons">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/cars">Our Cars</Link>
              </li>
              <li>
                <Link href="/booking">Book Now</Link>
              </li>
              <li>
                <Link href="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Our Services</h4>
            <ul className="footer-links">
              <li>
                <a href="#">Airport Transfers</a>
              </li>
              <li>
                <a href="#">Corporate Rentals</a>
              </li>
              <li>
                <a href="#">Long-Term Rentals</a>
              </li>
              <li>
                <a href="#">Wedding Car Rentals</a>
              </li>
              <li>
                <a href="#">Self-Drive Options</a>
              </li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Contact Info</h4>
            <ul className="contact-info">
              <li>
                <i className="fas fa-map-marker-alt"></i> 123 Bharat Marg, Sector 17, Chandigarh, 160017, India
              </li>
              <li>
                <i className="fas fa-phone-alt"></i> +91 98765 43210
              </li>
              <li>
                <i className="fas fa-envelope"></i> info@bharatrentals.com
              </li>
              <li>
                <i className="fas fa-clock"></i> Mon-Sat: 9:00 AM - 8:00 PM
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Bharat Rentals. All rights reserved.</p>
          <ul className="footer-bottom-links">
            <li>
              <a href="#">Privacy Policy</a>
            </li>
            <li>
              <a href="#">Terms & Conditions</a>
            </li>
            <li>
              <a href="#">FAQ</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

