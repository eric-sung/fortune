import React from 'react';
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function FortuneCalculation() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="section gradient-bg text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Fortune Calculation Services
            </h1>
            <p className="text-lg md:text-xl opacity-90 mb-8">
              Discover your future path with our advanced predictive algorithms. Choose any calculation below to begin your journey of self-discovery.
            </p>
          </div>
        </div>
      </section>
      
      {/* Fortune Calculation List */}
      <section className="section bg-gray-light">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Future Fortune */}
            <div className="card p-6 bg-white hover:shadow-xl transition-all">
              <div className="w-16 h-16 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <Image src="/crystal-ball.svg" alt="Future Fortune" width={40} height={40} />
              </div>
              <h3 className="text-xl font-bold mb-2">Future Fortune Reading</h3>
              <p className="text-gray-dark mb-4">
                Comprehensive analysis of your future trends based on your birth information. Covers career, wealth, health, and relationships for the coming year.
              </p>
              <Link 
                href="/fortune-calculation/future-fortune" 
                className="btn-primary inline-block"
              >
                Start Reading
              </Link>
            </div>
            
            {/* Wealth Fortune */}
            <div className="card p-6 bg-white hover:shadow-xl transition-all">
              <div className="w-16 h-16 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <Image src="/tarot.svg" alt="Wealth Fortune" width={40} height={40} />
              </div>
              <h3 className="text-xl font-bold mb-2">Wealth Prediction</h3>
              <p className="text-gray-dark mb-4">
                In-depth analysis of your wealth trends, financial opportunities, and challenges. Receive personalized advice on investments and money management.
              </p>
              <Link 
                href="/fortune-calculation/wealth" 
                className="btn-primary inline-block"
              >
                Start Reading
              </Link>
            </div>
            
            {/* Career Development */}
            <div className="card p-6 bg-white hover:shadow-xl transition-all">
              <div className="w-16 h-16 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <Image src="/astrology.svg" alt="Career Development" width={40} height={40} />
              </div>
              <h3 className="text-xl font-bold mb-2">Career Development</h3>
              <p className="text-gray-dark mb-4">
                Discover your ideal career path based on your talents and personality. Forecast career opportunities and receive guidance for professional growth.
              </p>
              <Link 
                href="/fortune-calculation/career" 
                className="btn-primary inline-block"
              >
                Start Reading
              </Link>
            </div>
            
            {/* Love Compatibility */}
            <div className="card p-6 bg-white hover:shadow-xl transition-all">
              <div className="w-16 h-16 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Love Compatibility</h3>
              <p className="text-gray-dark mb-4">
                Analyze your romantic destiny and compatibility with potential partners. Discover the traits of your ideal match and upcoming relationship opportunities.
              </p>
              <Link 
                href="/fortune-calculation/love" 
                className="btn-primary inline-block"
              >
                Start Reading
              </Link>
            </div>
            
            {/* Past Life Reading */}
            <div className="card p-6 bg-white hover:shadow-xl transition-all">
              <div className="w-16 h-16 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Past Life Reading</h3>
              <p className="text-gray-dark mb-4">
                Uncover your past life identities and experiences. Understand how your previous incarnations influence your current talents, challenges, and life purpose.
              </p>
              <Link 
                href="/fortune-calculation/past-life" 
                className="btn-primary inline-block"
              >
                Start Reading
              </Link>
            </div>
            
            {/* Name Analysis */}
            <div className="card p-6 bg-white hover:shadow-xl transition-all">
              <div className="w-16 h-16 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Name Analysis & Creation</h3>
              <p className="text-gray-dark mb-4">
                Analyze the energy and influence of your name or create a powerful new name for yourself or your child based on numerology and cosmic energies.
              </p>
              <Link 
                href="/fortune-calculation/naming" 
                className="btn-primary inline-block"
              >
                Start Reading
              </Link>
            </div>
            
            {/* Ex-Partner Reading */}
            <div className="card p-6 bg-white hover:shadow-xl transition-all">
              <div className="w-16 h-16 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Ex-Partner Reading</h3>
              <p className="text-gray-dark mb-4">
                Gain insights into your past relationship dynamics and your ex-partner's current situation. Understand the karmic bonds and find closure to move forward.
              </p>
              <Link 
                href="/fortune-calculation/ex-partner" 
                className="btn-primary inline-block"
              >
                Start Reading
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
