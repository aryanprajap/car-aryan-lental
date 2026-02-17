import Image from "next/image"
import PageScript from "../page-script"
import Header from "../components/header"
import Footer from "../components/footer"

export default function Contact() {
  return (
    <div className="app">
      {/* Header Section */}
      <Header />

      {/* Contact Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Have questions or need assistance? Our team is here to help</p>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="contact-info">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <h3>Visit Us</h3>
              <p>
                123 Bharat Marg, Sector 17
                <br />
                Chandigarh, 160017
                <br />
                India
              </p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-phone-alt"></i>
              </div>
              <h3>Call Us</h3>
              <p>
                +91 98765 43210
                <br />
                +91 12345 67890
              </p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <h3>Email Us</h3>
              <p>
                info@bharatrentals.com
                <br />
                support@bharatrentals.com
              </p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-clock"></i>
              </div>
              <h3>Working Hours</h3>
              <p>
                Monday - Saturday: 9:00 AM - 8:00 PM
                <br />
                Sunday: 10:00 AM - 6:00 PM
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section">
        <div className="container">
          <div className="contact-container">
            <div className="contact-form-wrapper">
              <h2>Send Us a Message</h2>
              <form id="contact-form" className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Your Name</label>
                    <input type="text" id="name" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Your Email</label>
                    <input type="email" id="email" required />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input type="text" id="subject" required />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Your Message</label>
                  <textarea id="message" rows={5} required></textarea>
                </div>
                <button type="submit" className="btn primary-btn">
                  Send Message
                </button>
              </form>
            </div>
            <div className="contact-map">
              <Image src="/images/contact-us.webp" alt="Contact Us" width={600} height={400} className="rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      <PageScript />
    </div>
  )
}

