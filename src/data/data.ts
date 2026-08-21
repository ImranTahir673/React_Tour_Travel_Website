import { ServiceItem, Destination, Testimonial, FooterLinks } from '../types';

export const services: ServiceItem[] = [
  {
    id: 1,
    icon: '🗺️',
    title: 'Guided Tours',
    description: 'Expert-led guided tours to the world\'s most breathtaking destinations with personalized itineraries.'
  },
  {
    id: 2,
    icon: '✈️',
    title: 'Flight Booking',
    description: 'Seamless flight booking with the best deals and flexible options for your travel plans.'
  },
  {
    id: 3,
    icon: '🏨',
    title: 'Hotel Reservations',
    description: 'Handpicked luxury and boutique hotels ensuring comfort and an unforgettable stay.'
  },
  {
    id: 4,
    icon: '🎯',
    title: 'Custom Packages',
    description: 'Tailor-made travel packages designed around your preferences, budget, and dream destinations.'
  }
];

export const destinations: Destination[] = [
  {
    id: 1,
    image: '/images/santorini.jpg',
    title: 'Santorini, Greece',
    location: 'Europe',
    price: '$1,299',
    rating: 4.9,
    duration: '7 Days',
    description: 'Discover the iconic white-washed buildings and stunning sunsets of the Greek islands.'
  },
  {
    id: 2,
    image: '/images/bali.jpg',
    title: 'Bali, Indonesia',
    location: 'Asia',
    price: '$899',
    rating: 4.8,
    duration: '5 Days',
    description: 'Explore lush rice terraces, ancient temples, and vibrant cultural experiences.'
  },
  {
    id: 3,
    image: '/images/paris.jpg',
    title: 'Paris, France',
    location: 'Europe',
    price: '$1,499',
    rating: 4.7,
    duration: '6 Days',
    description: 'Experience the City of Light with its art, cuisine, and timeless romantic charm.'
  },
  {
    id: 4,
    image: '/images/maldives.jpg',
    title: 'Maldives',
    location: 'South Asia',
    price: '$2,199',
    rating: 5.0,
    duration: '8 Days',
    description: 'Relax in luxury overwater villas surrounded by crystal-clear turquoise waters.'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Travel Blogger',
    initials: 'SJ',
    rating: 5,
    quote: 'Wanderlust made our Bali trip absolutely magical. Every detail was perfectly planned, from the hidden waterfall tours to the beachfront dining. Highly recommend!'
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Photographer',
    initials: 'MC',
    rating: 5,
    quote: 'The Santorini package exceeded all expectations. The sunset cruise and wine tasting were incredible highlights. Already planning my next trip with them!'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Adventure Enthusiast',
    initials: 'ER',
    rating: 5,
    quote: 'From booking to departure, everything was seamless. The Maldives resort they recommended was paradise on earth. Best vacation of my life!'
  }
];

export const footerLinks: FooterLinks = {
  company: [
    { label: 'About Us', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Press', href: '#' }
  ],
  support: [
    { label: 'Help Center', href: '#' },
    { label: 'Safety', href: '#' },
    { label: 'Cancellation', href: '#' },
    { label: 'Contact Us', href: '#' }
  ],
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
    { label: 'Sitemap', href: '#' }
  ]
};
