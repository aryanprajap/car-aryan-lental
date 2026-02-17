import Image from "next/image"
import Link from "next/link"
import PageScript from "./page-script"
import Header from "./components/header"
import Footer from "./components/footer"

export default function Home() {
  return (
    <div className="app">
      {/* Header Section */}
      <Header />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1>Drive Your Dreams</h1>
            <p>
              Experience premium mobility solutions across India with our extensive fleet of luxury, comfort, and
              economy vehicles.
            </p>
            <div className="hero-buttons">
              <Link href="/booking" className="btn primary-btn">
                Reserve Now
              </Link>
              <Link href="/cars" className="btn secondary-btn">
                Explore Cars
              </Link>
            </div>
          </div>
          <div className="booking-widget">
            <h3>Quick Reservation</h3>
            <form className="quick-booking-form">
              <div className="form-group">
                <label htmlFor="pickup-location">Pickup Location</label>
                <select id="pickup-location" required>
                  <option value="">Select Location</option>
                  <option value="New Delhi">New Delhi</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Bangalore">Bangalore</option>
                  <option value="Chennai">Chennai</option>
                  <option value="Hyderabad">Hyderabad</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="pickup-date">Pickup Date</label>
                <input type="date" id="pickup-date" required />
              </div>
              <div className="form-group">
                <label htmlFor="return-date">Return Date</label>
                <input type="date" id="return-date" required />
              </div>
              <div className="form-group">
                <label htmlFor="car-type">Vehicle Type</label>
                <select id="car-type" required>
                  <option value="">Select Vehicle</option>
                  <option value="economy">Economy</option>
                  <option value="sedan">Sedan</option>
                  <option value="suv">SUV</option>
                  <option value="luxury">Luxury</option>
                </select>
              </div>
              <button type="submit" className="btn primary-btn">
                Check Availability
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">What We Offer</span>
            <h2 className="section-title">Our Premium Services</h2>
            <p className="section-description">
              Experience the ultimate in convenience and luxury with our comprehensive range of car rental services
            </p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-car"></i>
              </div>
              <h3>Diverse Fleet</h3>
              <p>
                Choose from our extensive collection of vehicles ranging from economy to luxury to suit your needs and
                preferences.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-map-marked-alt"></i>
              </div>
              <h3>Nationwide Coverage</h3>
              <p>
                With presence in over 20 cities across India, we ensure you have access to premium mobility wherever you
                go.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Safety Assured</h3>
              <p>
                All our vehicles undergo rigorous safety checks and sanitization to ensure your well-being on the road.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-headset"></i>
              </div>
              <h3>24/7 Support</h3>
              <p>
                Our dedicated customer service team is available round the clock to assist you with any queries or
                concerns.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cars Showcase Section */}
      <section className="fleet-showcase">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Our Vehicles</span>
            <h2 className="section-title">Premium Car Selection</h2>
            <p className="section-description">
              Discover our handpicked collection of well-maintained vehicles for your journey
            </p>
          </div>
          <div className="fleet-tabs">
            <button className="fleet-tab active" data-category="all">
              <i className="fas fa-th-large"></i> All
            </button>
            <button className="fleet-tab" data-category="economy">
              <i className="fas fa-car-side"></i> Economy
            </button>
            <button className="fleet-tab" data-category="sedan">
              <i className="fas fa-car"></i> Sedan
            </button>
            <button className="fleet-tab" data-category="suv">
              <i className="fas fa-truck"></i> SUV
            </button>
            <button className="fleet-tab" data-category="luxury">
              <i className="fas fa-gem"></i> Luxury
            </button>
          </div>
          <div className="fleet-grid">
            <div className="fleet-card economy">
              <div className="fleet-image">
                <Image src="/images/swift.webp" alt="Maruti Suzuki Swift" width={300} height={200} />
                <div className="fleet-tag">Economy</div>
                <div className="fleet-price">
                  ₹1,500<span>/day</span>
                </div>
              </div>
              <div className="fleet-details">
                <h3>Maruti Suzuki Swift</h3>
                <div className="fleet-features">
                  <div className="feature">
                    <i className="fas fa-user"></i> 5 Seats
                  </div>
                  <div className="feature">
                    <i className="fas fa-suitcase"></i> 2 Bags
                  </div>
                  <div className="feature">
                    <i className="fas fa-gas-pump"></i> Petrol
                  </div>
                  <div className="feature">
                    <i className="fas fa-cog"></i> Manual
                  </div>
                </div>
                <Link href="/booking" className="btn primary-btn">
                  Rent Now
                </Link>
              </div>
            </div>
            <div className="fleet-card sedan">
              <div className="fleet-image">
                <Image src="/images/honda-city.png" alt="Honda City" width={300} height={200} />
                <div className="fleet-tag">Sedan</div>
                <div className="fleet-price">
                  ₹2,500<span>/day</span>
                </div>
              </div>
              <div className="fleet-details">
                <h3>Honda City</h3>
                <div className="fleet-features">
                  <div className="feature">
                    <i className="fas fa-user"></i> 5 Seats
                  </div>
                  <div className="feature">
                    <i className="fas fa-suitcase"></i> 3 Bags
                  </div>
                  <div className="feature">
                    <i className="fas fa-gas-pump"></i> Petrol
                  </div>
                  <div className="feature">
                    <i className="fas fa-cog"></i> Automatic
                  </div>
                </div>
                <Link href="/booking" className="btn primary-btn">
                  Rent Now
                </Link>
              </div>
            </div>
            <div className="fleet-card suv">
              <div className="fleet-image">
                <Image src="/images/mahindra-xuv700.png" alt="Mahindra XUV700" width={300} height={200} />
                <div className="fleet-tag">SUV</div>
                <div className="fleet-price">
                  ₹3,500<span>/day</span>
                </div>
              </div>
              <div className="fleet-details">
                <h3>Mahindra XUV700</h3>
                <div className="fleet-features">
                  <div className="feature">
                    <i className="fas fa-user"></i> 7 Seats
                  </div>
                  <div className="feature">
                    <i className="fas fa-suitcase"></i> 4 Bags
                  </div>
                  <div className="feature">
                    <i className="fas fa-gas-pump"></i> Diesel
                  </div>
                  <div className="feature">
                    <i className="fas fa-cog"></i> Automatic
                  </div>
                </div>
                <Link href="/booking" className="btn primary-btn">
                  Rent Now
                </Link>
              </div>
            </div>
            <div className="fleet-card luxury">
              <div className="fleet-image">
                <Image src="/images/bmw-5-series.png" alt="BMW 5 Series" width={300} height={200} />
                <div className="fleet-tag">Luxury</div>
                <div className="fleet-price">
                  ₹8,000<span>/day</span>
                </div>
              </div>
              <div className="fleet-details">
                <h3>BMW 5 Series</h3>
                <div className="fleet-features">
                  <div className="feature">
                    <i className="fas fa-user"></i> 5 Seats
                  </div>
                  <div className="feature">
                    <i className="fas fa-suitcase"></i> 3 Bags
                  </div>
                  <div className="feature">
                    <i className="fas fa-gas-pump"></i> Petrol
                  </div>
                  <div className="feature">
                    <i className="fas fa-cog"></i> Automatic
                  </div>
                </div>
                <Link href="/booking" className="btn primary-btn">
                  Rent Now
                </Link>
              </div>
            </div>
          </div>
          <div className="view-all-container">
            <Link href="/cars" className="btn secondary-btn">
              View All Cars
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      <PageScript />
    </div>
  )
}

