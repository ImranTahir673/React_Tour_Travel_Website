import React from 'react';

export interface DestinationCardProps {
  image: string;
  title: string;
  location: string;
  price: string;
  rating: number;
  duration: string;
  description: string;
}

/**
 * DestinationCard - A reusable card displaying a travel destination.
 */
const DestinationCard: React.FC<DestinationCardProps> = ({
  image,
  title,
  location,
  price,
  rating,
  duration,
  description
}) => {
  return (
    <div className="destination-card">
      <div className="destination-card-image">
        <img src={image} alt={title} loading="lazy" />
        <span className="destination-price">{price}</span>
      </div>
      <div className="destination-card-body">
        <div className="destination-location">
          <span>📍</span>
          <span>{location}</span>
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="destination-footer">
          <div className="destination-rating">
            <span>⭐</span>
            <span>{rating}</span>
          </div>
          <span className="destination-duration">🕐 {duration}</span>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;
