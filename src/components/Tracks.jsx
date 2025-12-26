import React, { useState } from 'react';
import { motion } from 'framer-motion';
import TrackModal from './TrackModal';
import './Tracks.css';

const tracks = [
  {
    id: 1,
    title: "GenAI & LLM",
    desc: "Generative AI & Large Language Model Applications",
    img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=600&auto=format&fit=crop",
    problemStatements: [
      "AI-driven content generation for education",
      "Personalized learning assistants",
      "Code generation and optimization tools",
      "Creative arts and design automation"
    ],
    techStack: ["OpenAI API", "Hugging Face", "LangChain", "Python", "TensorFlow"]
  },
  {
    id: 2,
    title: "Robotics & Drones",
    desc: "Autonomous Systems and Drone Technology",
    img: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?q=80&w=600&auto=format&fit=crop",
    problemStatements: [
      "Autonomous delivery systems",
      "Disaster response and search & rescue",
      "Agricultural monitoring and precision farming",
      "Industrial automation and inspection"
    ],
    techStack: ["ROS", "Arduino", "Raspberry Pi", "Computer Vision", "Python/C++"]
  },
  {
    id: 3,
    title: "Cybersecurity",
    desc: "Threat Intelligence & Digital Security",
    img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=600&auto=format&fit=crop",
    problemStatements: [
      "Phishing detection & prevention",
      "Secure blockchain voting systems",
      "IoT device security",
      "Network intrusion detection"
    ],
    techStack: ["Kali Linux", "Wireshark", "Python", "Cryptography", "Network Security"]
  },
  {
    id: 4,
    title: "HealthTech",
    desc: "MedAI, Diagnostics & Healthcare Innovation",
    img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=600&auto=format&fit=crop",
    problemStatements: [
      "Remote patient monitoring",
      "AI-powered disease diagnosis",
      "Mental health support apps",
      "Personalized fitness & nutrition"
    ],
    techStack: ["React Native", "TensorFlow.js", "HealthKit", "Wearable APIs"]
  },
  {
    id: 5,
    title: "FinTech & Web3",
    desc: "Blockchain, Digital Trust & Financial Tech",
    img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=600&auto=format&fit=crop",
    problemStatements: [
      "Decentralized finance (DeFi) platforms",
      "Secure payment gateways",
      "Fraud detection systems",
      "NFT marketplaces"
    ],
    techStack: ["Solidity", "Ethereum", "Web3.js", "Node.js", "React"]
  },
  {
    id: 6,
    title: "Smart Cities & IoT",
    desc: "Edge Computing & Connected Infrastructure",
    img: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=600&auto=format&fit=crop",
    problemStatements: [
      "Smart traffic management",
      "Waste management optimization",
      "Energy consumption monitoring",
      "Public safety systems"
    ],
    techStack: ["Arduino", "MQTT", "AWS IoT", "Zigbee", "Data Analytics"]
  },
  {
    id: 7,
    title: "Green Tech",
    desc: "Energy, Agritech & Rural Innovation",
    img: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=600&auto=format&fit=crop",
    problemStatements: [
      "Renewable energy optimization",
      "Sustainable farming practices",
      "Water conservation solutions",
      "Carbon footprint tracking"
    ],
    techStack: ["IoT Sensors", "Data Visualization", "Mobile Apps", "Cloud Computing"]
  },
  {
    id: 8,
    title: "Transportation",
    desc: "AI-Driven Logistics & Mobility",
    img: "https://images.unsplash.com/photo-1494548162494-384bba4ab999?q=80&w=600&auto=format&fit=crop",
    problemStatements: [
      "Route optimization algorithms",
      "Vehicle fleet management",
      "Public transport scheduling",
      "Last-mile delivery solutions"
    ],
    techStack: ["Google Maps API", "Machine Learning", "Mobile Dev", "Real-time DB"]
  },
  {
    id: 9,
    title: "Open Innovation",
    desc: "Wildcard Track for Unique Ideas",
    img: "https://images.unsplash.com/photo-1460518451285-97b6aa326961?q=80&w=600&auto=format&fit=crop",
    problemStatements: [
      "Solving local community problems",
      "Educational tools",
      "Accessibility solutions",
      "Anything that breaks boundaries!"
    ],
    techStack: ["Any Stack", "Creative Coding", "Hardware/Software"]
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 70,
      damping: 15
    }
  }
};

const Tracks = () => {
  const [selectedTrack, setSelectedTrack] = useState(null);

  return (
    <section id="tracks" className="tracks-section">
      <div className="container">
        <h2 className="section-title">Innovation Tracks</h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="tracks-grid"
        >
          {tracks.map((track) => (
            <motion.div
              key={track.id}
              variants={itemVariants}
              className="track-card"
              onClick={() => setSelectedTrack(track)}
              layoutId={`track-${track.id}`}
            >
              <div className="track-image-container">
                <img src={track.img} alt={track.title} className="track-image" />
                <div className="track-overlay"></div>
              </div>
              <div className="track-content">
                <h3>{track.title}</h3>
                <p>{track.desc}</p>
                <div className="tap-hint">Tap for details</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <TrackModal track={selectedTrack} onClose={() => setSelectedTrack(null)} />
      </div>
    </section>
  );
};

export default Tracks;
