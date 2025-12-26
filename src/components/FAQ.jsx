import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import './FAQ.css';

const faqs = [
  {
    question: "Who can participate?",
    answer: "The hackathon is open to all engineering students. Teams must consist of 4-6 members from any recognized institution."
  },
  {
    question: "Is accommodation provided?",
    answer: "Yes, we provide comfortable night stay arrangements for all participants within the college campus, separate for boys and girls."
  },
  {
    question: "Do I need to pay to register?",
    answer: "Yes, there is a registration fee of ₹600 per student. This covers 4 meals, snacks, sway, and logistics for the entire 36-hour event."
  },
  {
    question: "Can I participate remotely?",
    answer: "No, CODESTORM 2026 is strictly an in-person offline hackathon held at Narsimha Reddy Engineering College, Hyderabad."
  },
  {
    question: "What should I bring?",
    answer: "Bring your laptops, chargers, extension cords, toiletries, and valid college ID cards. We'll handle the food and internet!"
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="container">
        <h2 className="section-title">Frequently Asked Questions</h2>

        <div className="faq-grid">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item glass-card" onClick={() => toggleAccordion(index)}>
              <div className="faq-header">
                <h3>{faq.question}</h3>
                {activeIndex === index ? <ChevronUp className="faq-icon" /> : <ChevronDown className="faq-icon" />}
              </div>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="faq-body"
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
