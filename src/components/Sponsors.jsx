import React from 'react';
import './Sponsors.css';

const sponsors = [
  { name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
  { name: "Microsoft", logo: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg" },
  { name: "GitHub", logo: "https://upload.wikimedia.org/wikipedia/commons/c/c2/GitHub_Invertocat_Logo.svg" },
  { name: "Vercel", logo: "https://assets.vercel.com/image/upload/v1588805858/repositories/vercel/logo.png" },
  { name: "DigitalOcean", logo: "https://upload.wikimedia.org/wikipedia/commons/f/ff/DigitalOcean_logo.svg" },
  { name: "Postman", logo: "https://upload.wikimedia.org/wikipedia/commons/c/c2/Postman_%28software%29.png" },
  { name: "MongoDB", logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/MongoDB_Logo.svg" },
  { name: "Auth0", logo: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Auth0_logo.svg" }
];

const Sponsors = () => {
  return (
    <section id="sponsors" className="sponsors-section">
      <div className="container">
        <h2 className="section-title">Backed By Industry Leaders</h2>
        <p className="sponsors-subtitle">
          Supported by companies that define the future of technology.
        </p>

        <div className="marquee">
          <div className="marquee-content">
            {sponsors.concat(sponsors).map((sponsor, index) => (
              <div key={index} className="sponsor-card">
                <img src={sponsor.logo} alt={sponsor.name} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sponsors;
