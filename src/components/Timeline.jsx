import React from 'react';
import { motion } from 'framer-motion';
import './Timeline.css';

const events = [
  { date: "15 Jan 2026", title: "Idea Pitch Submission", desc: "Submit your problem statement and proposed solution." },
  { date: "20 Jan 2026", title: "Acceptance", desc: "Selected teams will be announced." },
  { date: "31 Jan 2026", time: "10:00 AM", title: "Hackathon Begins", desc: "The 36-hour coding marathon kicks off." },
  { date: "01 Feb 2026", time: "07:00 PM", title: "Demo & Pitch Day", desc: "Showcase your prototype to the judges." }
];

const Timeline = () => {
  return (
    <section id="timeline" className="timeline-section">
      <div className="container">
        <h2 className="section-title">Event Timeline</h2>

        <div className="timeline">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
            >
              <div className="timeline-content glass-card">
                <div className="date-badge">{event.date}</div>
                {event.time && <div className="time-badge">{event.time}</div>}
                <h3>{event.title}</h3>
                <p>{event.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
