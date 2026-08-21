import React from 'react';
import SectionTitle from './SectionTitle';
import ServiceCard from './ServiceCard';
import { ServiceItem } from '../types';

export interface ServicesProps {
  services: ServiceItem[];
}

/**
 * Services - Section displaying all service offerings.
 * Demonstrates prop drilling: App -> Services -> ServiceCard
 */
const Services: React.FC<ServicesProps> = ({ services }) => {
  return (
    <section className="services" id="services">
      <div className="container">
        <SectionTitle
          badge="What We Offer"
          title="Our Premium Services"
          subtitle="From flights to custom itineraries, we handle every detail so you can focus on making memories."
        />
        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
