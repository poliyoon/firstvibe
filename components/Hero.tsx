
import React from 'react';
import type { ContentData } from '../data';

interface HeroProps {
  data: ContentData['hero'];
}

const Hero: React.FC<HeroProps> = ({ data }) => {
  const handleCTAClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetId = data.cta_target.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
      targetElement.setAttribute('tabindex', '-1');
      targetElement.focus({ preventScroll: true });
    }
  };

  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-white px-6 py-12 text-center">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-gray-900 mb-4">
          {data.brand}
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 mb-6">
          {data.tagline}
        </p>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-600 mb-10">
          {data.one_liner}
        </p>
        <a
          href={data.cta_target}
          onClick={handleCTAClick}
          className="inline-block bg-blue-600 text-white font-semibold py-3 px-8 rounded-md text-lg transition-transform duration-200 hover:scale-105 hover:bg-blue-700"
        >
          {data.cta_label}
        </a>
      </div>
    </section>
  );
};

export default Hero;
