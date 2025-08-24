
import React, { useState, useEffect } from 'react';
import type { ContentData } from '../data';

interface FooterProps {
  data: ContentData['footer'];
}

const Footer: React.FC<FooterProps> = ({ data }) => {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-white py-8 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
        <p className="text-gray-500 mb-4 sm:mb-0">
          © {currentYear} {data.copyright_name}. All rights reserved.
        </p>
        <nav className="flex space-x-6">
          {data.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-gray-500 hover:text-gray-900 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
