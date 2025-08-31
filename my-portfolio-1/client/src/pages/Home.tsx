import React from 'react';
import PortfolioSection from '../components/PortfolioSection';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <section className="bg-gray-100 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-bold text-gray-800">Welcome to My Portfolio</h1>
            <p className="mt-4 text-lg text-gray-600">
              I am a student and web developer passionate about creating beautiful and functional web applications.
            </p>
          </div>
        </section>
        <PortfolioSection />
      </main>
      <Footer />
    </div>
  );
};

export default Home;