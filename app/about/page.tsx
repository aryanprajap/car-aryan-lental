import Image from "next/image"
import PageScript from "../page-script"
import Header from "../components/header"
import Footer from "../components/footer"

export default function About() {
  return (
    <div className="app">
      {/* Header Section */}
      <Header />

      {/* About Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1>About Bharat Rentals</h1>
          <p>Your trusted partner for premium car rentals across India</p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="our-story">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                Bharat Rentals began with a simple vision: to provide Indians with access to premium vehicles without
                the burden of ownership. What started as a small fleet of 5 cars in Chandigarh has now grown into one of
                India's most trusted car rental services with operations in over 20 cities.
              </p>
              <p>
                Our journey has been defined by our commitment to customer satisfaction, safety, and innovation. We've
                continuously evolved our services to meet the changing needs of our customers, introducing online
                booking, contactless pickup, and a diverse fleet of vehicles ranging from economy to luxury.
              </p>
              <p>
                Today, Bharat Rentals stands as a symbol of reliability and excellence in the Indian car rental
                industry, serving thousands of satisfied customers every month.
              </p>
            </div>
            <div className="story-image">
              <Image
                src="/images/our-story.jpeg"
                alt="Bharat Rentals Story"
                width={600}
                height={400}
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="our-mission">
        <div className="container">
          <div className="mission-content">
            <div className="mission-image">
              <Image src="/images/mission.webp" alt="Our Mission" width={600} height={400} className="rounded-lg" />
            </div>
            <div className="mission-text">
              <h2>Our Mission</h2>
              <p>
                At Bharat Rentals, our mission is to revolutionize the way India travels by providing accessible,
                reliable, and premium mobility solutions that cater to diverse needs and preferences.
              </p>
              <div className="mission-points">
                <div className="mission-point">
                  <div className="point-icon">
                    <i className="fas fa-check-circle"></i>
                  </div>
                  <div className="point-text">
                    <h4>Customer-Centric Approach</h4>
                    <p>
                      We put our customers at the heart of everything we do, constantly striving to exceed their
                      expectations.
                    </p>
                  </div>
                </div>
                <div className="mission-point">
                  <div className="point-icon">
                    <i className="fas fa-check-circle"></i>
                  </div>
                  <div className="point-text">
                    <h4>Quality and Safety</h4>
                    <p>
                      We maintain the highest standards of vehicle quality and safety to ensure peace of mind for our
                      customers.
                    </p>
                  </div>
                </div>
                <div className="mission-point">
                  <div className="point-icon">
                    <i className="fas fa-check-circle"></i>
                  </div>
                  <div className="point-text">
                    <h4>Innovation</h4>
                    <p>
                      We continuously innovate our services and processes to stay ahead of the curve and offer the best
                      experience.
                    </p>
                  </div>
                </div>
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

