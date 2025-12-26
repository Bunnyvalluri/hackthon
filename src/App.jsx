import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Tracks from './components/Tracks';
import Timeline from './components/Timeline';
import Registration from './components/Registration';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import RegisterModal from './components/RegisterModal';
import ScrollProgress from './components/ScrollProgress';
import Prizes from './components/Prizes';
import Sponsors from './components/Sponsors';
import JoinRevolution from './components/JoinRevolution';
import { initGA, initAdSense } from './utils/analytics';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    initGA();
    initAdSense();
  }, []);

  const handleRegister = () => {
    window.open('https://forms.gle/8RugCiYj9dYkNwk39', '_blank');
  };

  return (
    <div className="App">
      <ScrollProgress />
      <Navbar onRegister={handleRegister} />
      <Hero onRegister={handleRegister} />
      <About />
      <Prizes />
      <Tracks />
      <Timeline />
      <Sponsors />
      <Registration onRegister={handleRegister} />
      <FAQ />
      <JoinRevolution onRegister={handleRegister} />
      <Contact />
      {/* <RegisterModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} /> */}
    </div>
  );
}

export default App;
