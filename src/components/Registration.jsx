import React from 'react';
import { CheckCircle, Wifi, Coffee, AlertCircle } from 'lucide-react';
import './Registration.css';

const amenities = [
  "4 Full Meals (Breakfast, Lunch, Dinner)",
  "4 Snacks & Refreshments",
  "Comfortable Night Stay Arrangements",
  "Official T-Shirt & Swag Kit",
  "Participation Certificate",
];

const facilities = [
  { icon: <Wifi />, name: "High-Speed WiFi" },
  { icon: <Coffee />, name: "24/7 Cafeteria" },
  { icon: <AlertCircle />, name: "First Aid & Support" },
];

const Registration = ({ onRegister }) => {
  return (
    <section id="logistics" className="registration-section">
      <div className="container">
        <h2 className="section-title">Registration & Logistics</h2>
        <div className="registration-tagline">
          <p className="tagline-subtitle">CODESTORM 2026</p>
        </div>

        <div className="registration-grid">
          <div className="reg-card glass-card">
            <h3>Team Details</h3>
            <div className="price-tag">
              <span className="currency">₹</span>
              <span className="amount">600</span>
              <span className="per">/student</span>
            </div>
            <ul className="details-list">
              <li>Team Size: <strong>4 - 6 Members</strong></li>
              <li>Eligibility: Engineering Students</li>
            </ul>
            <button
              onClick={onRegister}
              className="btn-primary full-width"
            >
              Register & Pay
            </button>
          </div>

          <div className="amenities-card glass-card">
            <h3>What's Included?</h3>
            <ul className="amenities-list">
              {amenities.map((item, index) => (
                <li key={index}>
                  <CheckCircle size={20} className="check-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="facilities-row">
              {facilities.map((fac, idx) => (
                <div key={idx} className="facility-item">
                  {fac.icon}
                  <span>{fac.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Registration;
