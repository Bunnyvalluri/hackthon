import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Award, Star, Lightbulb, Globe, Zap, Users } from 'lucide-react';
import SpecialPrizeModal from './SpecialPrizeModal';
import './Prizes.css';

const prizes = [
  {
    rank: 2,
    title: "Runner Up",
    amount: "₹30,000",
    icon: <Medal size={48} className="medal-silver" />,
    perks: ["Silver Certificates", "Swag Kits", "Internship Opportunities"],
    color: "var(--text-secondary)"
  },
  {
    rank: 1,
    title: "Champion",
    amount: "₹50,000",
    icon: <Trophy size={64} className="medal-gold" />,
    perks: ["Gold Certificates", "Premium Swag", "Paid Internships", "Incubation Support"],
    color: "#ffd700"
  },
  {
    rank: 3,
    title: "Second Runner Up",
    amount: "₹20,000",
    icon: <Medal size={48} className="medal-bronze" />,
    perks: ["Bronze Certificates", "Swag Kits", "Mentorship Sessions"],
    color: "#cd7f32"
  }
];

const categories = [
  {
    title: "Best All-Girls Team",
    icon: <Users size={28} />,
    description: "Celebrating diversity and empowering women in technology. This award goes to the most outstanding team composed entirely of female developers/designers.",
    criteria: [
      "Team must be 100% female participants",
      "Functionality and technical complexity",
      "Impact of the solution",
      "Overall presentation"
    ],
    reward: "₹10,000 + Special Mentorship"
  },
  {
    title: "Best UI/UX Design",
    icon: <Award size={28} />,
    description: "For the team that prioritizes user experience and creates the most visually stunning and intuitive interface.",
    criteria: [
      "Aesthetics and visual appeal",
      "Ease of use and intuitiveness",
      "Accessibility considerations",
      "Consistency in design language"
    ],
    reward: "₹5,000 + Design Resources Pack"
  },
  {
    title: "Most Innovative Solution",
    icon: <Lightbulb size={28} />,
    description: "Awarded to the team that thinks outside the box and proposes a novel solution to a challenging problem.",
    criteria: [
      "Uniqueness of the idea",
      "Creativity in implementation",
      "Use of cutting-edge technology",
      "Potential for future scalability"
    ],
    reward: "₹8,000 + Tech Gadgets"
  },
  {
    title: "Social Impact Award",
    icon: <Globe size={28} />,
    description: "Recognizing the project with the highest potential to create positive change in society or the environment.",
    criteria: [
      "Relevance to social/environmental issues",
      "Potential reach and impact",
      "Sustainability of the solution",
      "Ethical considerations"
    ],
    reward: "₹7,000 + NGO Partnership Opportunity"
  }
];

const Prizes = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <section id="prizes" className="prizes-section">
      <div className="container">
        <h2 className="section-title">Prizes & Awards</h2>

        <div className="podium-container">
          {prizes.map((prize, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: prize.rank * 0.2 }} // Delay based on rank for effect
              className={`prize-card rank-${prize.rank} glass-card`}
            >
              <div className="icon-wrapper">
                {prize.icon}
                <div className={`glow-effect rank-${prize.rank}-glow`}></div>
              </div>
              <h3 style={{ color: prize.color }}>{prize.title}</h3>
              <div className="prize-amount">{prize.amount}</div>
              <ul className="prize-perks">
                {prize.perks.map((perk, i) => (
                  <li key={i}>{perk}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="special-categories">
          <h3>Special Category Awards</h3>
          <p className="subtitle">Click on a category to see details</p>
          <div className="categories-grid">
            {categories.map((cat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05, borderColor: 'var(--accent-cyan)' }}
                whileTap={{ scale: 0.95 }}
                className="category-card glass-card"
                onClick={() => setSelectedCategory(cat)}
                style={{ cursor: 'pointer' }}
              >
                <div className="cat-icon">{cat.icon}</div>
                <span>{cat.title}</span>
                <div className="card-hint">View Details</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <SpecialPrizeModal
        prize={selectedCategory}
        onClose={() => setSelectedCategory(null)}
      />
    </section>
  );
};

export default Prizes;
