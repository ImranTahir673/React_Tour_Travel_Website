import React from 'react';
import { ServiceItem } from '../types';

export interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
}

/**
 * ServiceCard - A reusable card displaying a service offering.
 */
const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description }) => {
  return (
    <div className="service-card">
      <div className="service-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default ServiceCard;
