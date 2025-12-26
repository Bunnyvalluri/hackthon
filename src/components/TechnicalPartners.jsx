import React from 'react';
import './TechnicalPartners.css';

const partners = [
  {
    name: "CodeChef",
    logo: "https://cdn.codechef.com/images/cc-logo.svg",
    description: "Competitive Programming Platform"
  },
  {
    name: "HackerRank",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/40/HackerRank_Icon-1000px.png",
    description: "Coding Challenges & Assessments"
  },
  {
    name: "GitHub",
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/c2/GitHub_Invertocat_Logo.svg",
    description: "Version Control & Collaboration"
  }
];

const TechnicalPartners = () => {
  return (
    <section id="technical-partners" className="technical-partners-section">
      <div className="container">
        <h2 className="section-title">Technical Partners</h2>
        <p className="partners-subtitle">
          Industry-leading platforms empowering our hackathon experience.
        </p>

        <div className="partners-grid">
          {partners.map((partner, index) => (
            <div key={index} className="partner-card glass-card">
              <div className="partner-logo-container">
                <img src={partner.logo} alt={partner.name} className="partner-logo" />
              </div>
              <h3 className="partner-name">{partner.name}</h3>
              <p className="partner-description">{partner.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnicalPartners;
