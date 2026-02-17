"use client"

import { useState } from "react"
import Image from "next/image"
import PageScript from "../page-script"
import Header from "../components/header"
import Footer from "../components/footer"

export default function Booking() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    pickupLocation: "",
    dropoffLocation: "",
    pickupDate: "",
    pickupTime: "",
    returnDate: "",
    returnTime: "",
    selectedCar: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    drivingLicense: "",
    paymentMethod: "",
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const nextStep = () => {
    setCurrentStep(currentStep + 1)
    window.scrollTo(0, 0)
  }

  const prevStep = () => {
    setCurrentStep(currentStep - 1)
    window.scrollTo(0, 0)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Process booking
    alert("Booking successful! Your booking reference is BR" + Math.floor(Math.random() * 1000000))
    // Redirect to home page
    window.location.href = "/"
  }

  return (
    <div className="app">
      {/* Header Section */}
      <Header />

      {/* Booking Hero Section */}
      <section className="booking-hero">
        <div className="container">
          <h1>Book Your Dream Car</h1>
          <p>Experience the ultimate in luxury and comfort with our premium fleet</p>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="booking-form-section">
        <div className="container">
          <div className="booking-container">
            <div className="booking-steps">
              <div className={`step ${currentStep >= 1 ? "active" : ""} ${currentStep > 1 ? "completed" : ""}`}>
                <div className="step-number">{currentStep > 1 ? <i className="fas fa-check"></i> : 1}</div>
                <div className="step-text">Choose Location</div>
              </div>
              <div className={`step ${currentStep >= 2 ? "active" : ""} ${currentStep > 2 ? "completed" : ""}`}>
                <div className="step-number">{currentStep > 2 ? <i className="fas fa-check"></i> : 2}</div>
                <div className="step-text">Select Car</div>
              </div>
              <div className={`step ${currentStep >= 3 ? "active" : ""} ${currentStep > 3 ? "completed" : ""}`}>
                <div className="step-number">{currentStep > 3 ? <i className="fas fa-check"></i> : 3}</div>
                <div className="step-text">Personal Details</div>
              </div>
              <div className={`step ${currentStep >= 4 ? "active" : ""}`}>
                <div className="step-number">4</div>
                <div className="step-text">Payment</div>
              </div>
            </div>

            <form id="booking-form" className="booking-form" onSubmit={handleSubmit}>
              {/* Step 1: Choose Location & Dates */}
              <div className={`form-step ${currentStep === 1 ? "active" : ""}`}>
                <h3>Choose Your Location & Dates</h3>
                <div className="form-group">
                  <label htmlFor="pickupLocation">Pickup Location</label>
                  <select
                    id="pickupLocation"
                    name="pickupLocation"
                    value={formData.pickupLocation}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Pickup Location</option>
                    <option value="New Delhi">New Delhi</option>
                    <option value="Chandigarh">Chandigarh</option>
                    <option value="Jaipur">Jaipur</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Bangalore">Bangalore</option>
                    <option value="Chennai">Chennai</option>
                    <option value="Kolkata">Kolkata</option>
                    <option value="Hyderabad">Hyderabad</option>
                    <option value="Pune">Pune</option>
                    <option value="Ahmedabad">Ahmedabad</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="dropoffLocation">Drop-off Location</label>
                  <select
                    id="dropoffLocation"
                    name="dropoffLocation"
                    value={formData.dropoffLocation}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Drop-off Location</option>
                    <option value="New Delhi">New Delhi</option>
                    <option value="Chandigarh">Chandigarh</option>
                    <option value="Jaipur">Jaipur</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Bangalore">Bangalore</option>
                    <option value="Chennai">Chennai</option>
                    <option value="Kolkata">Kolkata</option>
                    <option value="Hyderabad">Hyderabad</option>
                    <option value="Pune">Pune</option>
                    <option value="Ahmedabad">Ahmedabad</option>
                  </select>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="pickupDate">Pickup Date</label>
                    <input
                      type="date"
                      id="pickupDate"
                      name="pickupDate"
                      value={formData.pickupDate}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="pickupTime">Pickup Time</label>
                    <input
                      type="time"
                      id="pickupTime"
                      name="pickupTime"
                      value={formData.pickupTime}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="returnDate">Return Date</label>
                    <input
                      type="date"
                      id="returnDate"
                      name="returnDate"
                      value={formData.returnDate}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="returnTime">Return Time</label>
                    <input
                      type="time"
                      id="returnTime"
                      name="returnTime"
                      value={formData.returnTime}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-buttons">
                  <button type="button" className="btn primary-btn" onClick={nextStep}>
                    Continue to Select Car
                  </button>
                </div>
              </div>

              {/* Step 2: Select Car */}
              <div className={`form-step ${currentStep === 2 ? "active" : ""}`}>
                <h3>Select Your Car</h3>
                <div className="car-selection">
                  <div className={`car-option ${formData.selectedCar === "swift" ? "selected" : ""}`}>
                    <input
                      type="radio"
                      id="swift"
                      name="selectedCar"
                      value="swift"
                      checked={formData.selectedCar === "swift"}
                      onChange={handleChange}
                      className="car-radio"
                    />
                    <label htmlFor="swift" className="car-label">
                      <div className="car-image">
                        <Image src="/images/swift.webp" alt="Maruti Suzuki Swift" width={250} height={150} />
                      </div>
                      <div className="car-info">
                        <h4>Maruti Suzuki Swift</h4>
                        <div className="car-features">
                          <span>
                            <i className="fas fa-user"></i> 5 Seats
                          </span>
                          <span>
                            <i className="fas fa-suitcase"></i> 2 Bags
                          </span>
                          <span>
                            <i className="fas fa-gas-pump"></i> Petrol
                          </span>
                        </div>
                        <div className="car-price">₹1,500 / day</div>
                      </div>
                    </label>
                  </div>

                  <div className={`car-option ${formData.selectedCar === "city" ? "selected" : ""}`}>
                    <input
                      type="radio"
                      id="city"
                      name="selectedCar"
                      value="city"
                      checked={formData.selectedCar === "city"}
                      onChange={handleChange}
                      className="car-radio"
                    />
                    <label htmlFor="city" className="car-label">
                      <div className="car-image">
                        <Image src="/images/honda-city.png" alt="Honda City" width={250} height={150} />
                      </div>
                      <div className="car-info">
                        <h4>Honda City</h4>
                        <div className="car-features">
                          <span>
                            <i className="fas fa-user"></i> 5 Seats
                          </span>
                          <span>
                            <i className="fas fa-suitcase"></i> 3 Bags
                          </span>
                          <span>
                            <i className="fas fa-gas-pump"></i> Petrol
                          </span>
                        </div>
                        <div className="car-price">₹2,500 / day</div>
                      </div>
                    </label>
                  </div>

                  <div className={`car-option ${formData.selectedCar === "xuv700" ? "selected" : ""}`}>
                    <input
                      type="radio"
                      id="xuv700"
                      name="selectedCar"
                      value="xuv700"
                      checked={formData.selectedCar === "xuv700"}
                      onChange={handleChange}
                      className="car-radio"
                    />
                    <label htmlFor="xuv700" className="car-label">
                      <div className="car-image">
                        <Image src="/images/mahindra-xuv700.png" alt="Mahindra XUV700" width={250} height={150} />
                      </div>
                      <div className="car-info">
                        <h4>Mahindra XUV700</h4>
                        <div className="car-features">
                          <span>
                            <i className="fas fa-user"></i> 7 Seats
                          </span>
                          <span>
                            <i className="fas fa-suitcase"></i> 4 Bags
                          </span>
                          <span>
                            <i className="fas fa-gas-pump"></i> Diesel
                          </span>
                        </div>
                        <div className="car-price">₹3,500 / day</div>
                      </div>
                    </label>
                  </div>
                </div>
                <div className="form-buttons">
                  <button type="button" className="btn secondary-btn" onClick={prevStep}>
                    Back
                  </button>
                  <button type="button" className="btn primary-btn" onClick={nextStep}>
                    Continue to Personal Details
                  </button>
                </div>
              </div>

              {/* Step 3: Personal Details */}
              <div className={`form-step ${currentStep === 3 ? "active" : ""}`}>
                <h3>Enter Your Details</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">First Name</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone</label>
                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="address">Address</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="city">City</label>
                    <input type="text" id="city" name="city" value={formData.city} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="zipCode">Zip Code</label>
                    <input
                      type="text"
                      id="zipCode"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="drivingLicense">Driving License Number</label>
                  <input
                    type="text"
                    id="drivingLicense"
                    name="drivingLicense"
                    value={formData.drivingLicense}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-buttons">
                  <button type="button" className="btn secondary-btn" onClick={prevStep}>
                    Back
                  </button>
                  <button type="button" className="btn primary-btn" onClick={nextStep}>
                    Continue to Payment
                  </button>
                </div>
              </div>

              {/* Step 4: Payment */}
              <div className={`form-step ${currentStep === 4 ? "active" : ""}`}>
                <h3>Payment Information</h3>
                <div className="payment-methods">
                  <div className="payment-method">
                    <input
                      type="radio"
                      id="creditCard"
                      name="paymentMethod"
                      value="creditCard"
                      checked={formData.paymentMethod === "creditCard"}
                      onChange={handleChange}
                      required
                    />
                    <label htmlFor="creditCard">Credit Card</label>
                  </div>
                  <div className="payment-method">
                    <input
                      type="radio"
                      id="debitCard"
                      name="paymentMethod"
                      value="debitCard"
                      checked={formData.paymentMethod === "debitCard"}
                      onChange={handleChange}
                    />
                    <label htmlFor="debitCard">Debit Card</label>
                  </div>
                  <div className="payment-method">
                    <input
                      type="radio"
                      id="upi"
                      name="paymentMethod"
                      value="upi"
                      checked={formData.paymentMethod === "upi"}
                      onChange={handleChange}
                    />
                    <label htmlFor="upi">UPI</label>
                  </div>
                </div>

                {(formData.paymentMethod === "creditCard" || formData.paymentMethod === "debitCard") && (
                  <div className="card-details">
                    <div className="form-group">
                      <label htmlFor="cardNumber">Card Number</label>
                      <input
                        type="text"
                        id="cardNumber"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        placeholder="1234 5678 9012 3456"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="cardName">Name on Card</label>
                      <input
                        type="text"
                        id="cardName"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                      />
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="expiryDate">Expiry Date</label>
                        <input
                          type="text"
                          id="expiryDate"
                          name="expiryDate"
                          value={formData.expiryDate}
                          onChange={handleChange}
                          placeholder="MM/YY"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="cvv">CVV</label>
                        <input
                          type="text"
                          id="cvv"
                          name="cvv"
                          value={formData.cvv}
                          onChange={handleChange}
                          placeholder="123"
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}

                {formData.paymentMethod === "upi" && (
                  <div className="upi-details">
                    <div className="form-group">
                      <label htmlFor="upiId">UPI ID</label>
                      <input type="text" id="upiId" name="upiId" placeholder="yourname@upi" required />
                    </div>
                  </div>
                )}

                <div className="booking-summary">
                  <h4>Booking Summary</h4>
                  <div className="summary-item">
                    <span>Car:</span>
                    <span>
                      {formData.selectedCar === "swift"
                        ? "Maruti Suzuki Swift"
                        : formData.selectedCar === "city"
                          ? "Honda City"
                          : formData.selectedCar === "xuv700"
                            ? "Mahindra XUV700"
                            : ""}
                    </span>
                  </div>
                  <div className="summary-item">
                    <span>Pickup:</span>
                    <span>
                      {formData.pickupLocation}, {formData.pickupDate} at {formData.pickupTime}
                    </span>
                  </div>
                  <div className="summary-item">
                    <span>Return:</span>
                    <span>
                      {formData.dropoffLocation}, {formData.returnDate} at {formData.returnTime}
                    </span>
                  </div>
                  <div className="summary-item total">
                    <span>Total:</span>
                    <span>
                      ₹
                      {formData.selectedCar === "swift"
                        ? "1,500"
                        : formData.selectedCar === "city"
                          ? "2,500"
                          : formData.selectedCar === "xuv700"
                            ? "3,500"
                            : "0"}{" "}
                      / day
                    </span>
                  </div>
                </div>

                <div className="form-buttons">
                  <button type="button" className="btn secondary-btn" onClick={prevStep}>
                    Back
                  </button>
                  <button type="submit" className="btn primary-btn">
                    Confirm Booking
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      <PageScript />
    </div>
  )
}

