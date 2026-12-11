import React from 'react';
import Hero from '../components/Hero';
import MediaRail from '../components/MediaRail';
import About from '../components/About';
import Approach from '../components/Approach';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Certificates from '../components/Certificates';
import Notes from '../components/Notes';
import Contact from '../components/Contact';

const Home = () => {
  return (
    <main>
      <Hero />
      <MediaRail />
      <About />
      <Approach />
      <Skills />
      <Projects />
      <Certificates />
      <Notes />
      <Contact />
    </main>
  );
};

export default Home;
