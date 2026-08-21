import React from 'react';
import { footerLinks } from '../data/data';
import { FooterLink } from '../types';

export interface FooterColumnProps {
  title: string;
  links: FooterLink[];
}

/**
 * FooterColumn - A reusable footer column that renders a list of links.
 */
const FooterColumn: React.FC<FooterColumnProps> = ({ title, links }) => {
  return (
    <div className="footer-col">
      <h4>{title}</h4>
      {links.map((link, index) => (
        <a key={index} href={link.href}>{link.label}</a>
      ))}
    </div>
  );
};

/**
 * Footer - The main website footer with brand info, link columns, and social icons.
 */
const Footer: React.FC = () => {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>Wander<span>lust</span></h3>
            <p>
              Making your travel dreams come true since 2020. We offer the best
              curated travel experiences to destinations around the globe.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="Instagram">📸</a>
              <a href="#" aria-label="YouTube">🎬</a>
            </div>
          </div>

          <FooterColumn title="Company" links={footerLinks.company} />
          <FooterColumn title="Support" links={footerLinks.support} />
          <FooterColumn title="Legal" links={footerLinks.legal} />
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Wanderlust. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
