import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Destinations from './components/Destinations';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import { services, destinations, testimonials } from './data/data';

/**
 * App - Root component that composes all sections of the travel website.
 * Data is imported here and drilled down to child components as typed props.
 */
const App: React.FC = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Services services={services} />
      <Destinations destinations={destinations} />
      <Testimonials testimonials={testimonials} />
      <Newsletter />
      <Footer />
    </>
  );
};

export default App;
