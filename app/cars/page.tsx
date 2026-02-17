import Link from "next/link"
import Image from "next/image"
import PageScript from "../page-script"
import Header from "../components/header"
import Footer from "../components/footer"

export default function Cars() {
  return (
    <div className="app">
      {/* Header Section */}
      <Header />

      {/* Cars Hero Section */}
      <section className="cars-hero">
        <div className="container">
          <h1>Our Premium Cars</h1>
          <p>Discover our extensive collection of luxury and comfort vehicles</p>
        </div>
      </section>

      {/* Car Filter Section */}
      <section className="car-filter">
        <div className="container">
          <div className="filter-buttons">
            <button className="filter-btn active" data-filter="all">
              <i className="fas fa-th-large"></i> All Cars
            </button>
            <button className="filter-btn" data-filter="economy">
              <i className="fas fa-car-side"></i> Economy
            </button>
            <button className="filter-btn" data-filter="sedan">
              <i className="fas fa-car"></i> Sedan
            </button>
            <button className="filter-btn" data-filter="suv">
              <i className="fas fa-truck"></i> SUV
            </button>
            <button className="filter-btn" data-filter="luxury">
              <i className="fas fa-gem"></i> Luxury
            </button>
          </div>
        </div>
      </section>

      {/* Car Grid Section */}
      <section className="car-grid">
        <div className="container">
          <div className="cars-container">
            {/* Economy Cars */}
            <div className="car-item economy">
              <div className="car-image">
                <Image src="/images/swift.webp" alt="Maruti Suzuki Swift" width={300} height={200} />
                <div className="car-tag">Economy</div>
              </div>
              <div className="car-details">
                <h3>Maruti Suzuki Swift</h3>
                <div className="car-features">
                  <div className="feature">
                    <i className="fas fa-user"></i>
                    <span>5 Seats</span>
                  </div>
                  <div className="feature">
                    <i className="fas fa-suitcase"></i>
                    <span>2 Bags</span>
                  </div>
                  <div className="feature">
                    <i className="fas fa-gas-pump"></i>
                    <span>Petrol</span>
                  </div>
                  <div className="feature">
                    <i className="fas fa-cog"></i>
                    <span>Manual</span>
                  </div>
                </div>
                <div className="car-price">
                  <span className="price">₹1,500</span>
                  <span className="period">/ day</span>
                </div>
                <Link href="/booking" className="btn primary-btn">
                  Rent Now
                </Link>
              </div>
            </div>

            <div className="car-item economy">
              <div className="car-image">
                <Image src="/images/i20.webp" alt="Hyundai i20" width={300} height={200} />
                <div className="car-tag">Economy</div>
              </div>
              <div className="car-details">
                <h3>Hyundai i20</h3>
                <div className="car-features">
                  <div className="feature">
                    <i className="fas fa-user"></i>
                    <span>5 Seats</span>
                  </div>
                  <div className="feature">
                    <i className="fas fa-suitcase"></i>
                    <span>2 Bags</span>
                  </div>
                  <div className="feature">
                    <i className="fas fa-gas-pump"></i>
                    <span>Petrol</span>
                  </div>
                  <div className="feature">
                    <i className="fas fa-cog"></i>
                    <span>Automatic</span>
                  </div>
                </div>
                <div className="car-price">
                  <span className="price">₹1,700</span>
                  <span className="period">/ day</span>
                </div>
                <Link href="/booking" className="btn primary-btn">
                  Rent Now
                </Link>
              </div>
            </div>

            {/* Sedan Cars */}
            <div className="car-item sedan">
              <div className="car-image">
                <Image src="/images/honda-city.png" alt="Honda City" width={300} height={200} />
                <div className="car-tag">Sedan</div>
              </div>
              <div className="car-details">
                <h3>Honda City</h3>
                <div className="car-features">
                  <div className="feature">
                    <i className="fas fa-user"></i>
                    <span>5 Seats</span>
                  </div>
                  <div className="feature">
                    <i className="fas fa-suitcase"></i>
                    <span>3 Bags</span>
                  </div>
                  <div className="feature">
                    <i className="fas fa-gas-pump"></i>
                    <span>Petrol</span>
                  </div>
                  <div className="feature">
                    <i className="fas fa-cog"></i>
                    <span>Automatic</span>
                  </div>
                </div>
                <div className="car-price">
                  <span className="price">₹2,500</span>
                  <span className="period">/ day</span>
                </div>
                <Link href="/booking" className="btn primary-btn">
                  Rent Now
                </Link>
              </div>
            </div>

            {/* SUV Cars */}
            <div className="car-item suv">
              <div className="car-image">
                <Image src="/images/mahindra-xuv700.png" alt="Mahindra XUV700" width={300} height={200} />
                <div className="car-tag">SUV</div>
              </div>
              <div className="car-details">
                <h3>Mahindra XUV700</h3>
                <div className="car-features">
                  <div className="feature">
                    <i className="fas fa-user"></i>
                    <span>7 Seats</span>
                  </div>
                  <div className="feature">
                    <i className="fas fa-suitcase"></i>
                    <span>4 Bags</span>
                  </div>
                  <div className="feature">
                    <i className="fas fa-gas-pump"></i>
                    <span>Diesel</span>
                  </div>
                  <div className="feature">
                    <i className="fas fa-cog"></i>
                    <span>Automatic</span>
                  </div>
                </div>
                <div className="car-price">
                  <span className="price">₹3,500</span>
                  <span className="period">/ day</span>
                </div>
                <Link href="/booking" className="btn primary-btn">
                  Rent Now
                </Link>
              </div>
            </div>

            {/* Luxury Cars */}
            <div className="car-item luxury">
              <div className="car-image">
                <Image src="/images/bmw-5-series.png" alt="BMW 5 Series" width={300} height={200} />
                <div className="car-tag">Luxury</div>
              </div>
              <div className="car-details">
                <h3>BMW 5 Series</h3>
                <div className="car-features">
                  <div className="feature">
                    <i className="fas fa-user"></i>
                    <span>5 Seats</span>
                  </div>
                  <div className="feature">
                    <i className="fas fa-suitcase"></i>
                    <span>3 Bags</span>
                  </div>
                  <div className="feature">
                    <i className="fas fa-gas-pump"></i>
                    <span>Petrol</span>
                  </div>
                  <div className="feature">
                    <i className="fas fa-cog"></i>
                    <span>Automatic</span>
                  </div>
                </div>
                <div className="car-price">
                  <span className="price">₹8,000</span>
                  <span className="period">/ day</span>
                </div>
                <Link href="/booking" className="btn primary-btn">
                  Rent Now
                </Link>
              </div>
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

