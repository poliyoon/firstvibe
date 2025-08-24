
import React from 'react';
import Hero from './components/Hero';
import Ideas from './components/Ideas';
import Footer from './components/Footer';
import SkipToContentLink from './components/SkipToContentLink';
import { content } from './data';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <SkipToContentLink targetId="main-content" />
      
      <header>
        <Hero data={content.hero} />
      </header>

      <main id="main-content" className="flex-grow">
        <Ideas data={content.ideas} />
      </main>

      <Footer data={content.footer} />
    </div>
  );
};

export default App;
