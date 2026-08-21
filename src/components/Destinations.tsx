import React from 'react';
import SectionTitle from './SectionTitle';
import DestinationCard from './DestinationCard';
import { Destination } from '../types';

export interface DestinationsProps {
  destinations: Destination[];
}

/**
 * Destinations - Section displaying popular travel destinations.
 * Demonstrates prop drilling: App -> Destinations -> DestinationCard
 */
const Destinations: React.FC<DestinationsProps> = ({ destinations }) => {
  return (
    <section className="destinations" id="destinations">
      <div className="container">
        <SectionTitle
          badge="Top Destinations"
          title="Explore Popular Destinations"
          subtitle="Handpicked destinations that offer unforgettable experiences and breathtaking beauty."
        />
        <div className="destinations-grid">
          {destinations.map((dest) => (
            <DestinationCard
              key={dest.id}
              image={dest.image}
              title={dest.title}
              location={dest.location}
              price={dest.price}
              rating={dest.rating}
              duration={dest.duration}
              description={dest.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
