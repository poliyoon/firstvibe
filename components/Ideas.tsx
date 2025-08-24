
import React from 'react';
import type { Idea } from '../data';

interface IdeasProps {
  data: Idea[];
}

const Ideas: React.FC<IdeasProps> = ({ data }) => {
  return (
    <section id="ideas" className="bg-gray-50 py-20 md:py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12 md:mb-16">
          Core Ideas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {data.map((idea, index) => (
            <div key={index} className="flex flex-col items-center md:items-start text-center md:text-left">
              <div className="text-4xl mb-4">{idea.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {idea.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {idea.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Ideas;
