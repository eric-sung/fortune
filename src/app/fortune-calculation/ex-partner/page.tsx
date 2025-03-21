'use client';

import React, { useState } from 'react';
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { generateFortune } from '@/utils/openai';

export default function ExPartnerReading() {
  const [formData, setFormData] = useState({
    yourName: '',
    yourGender: '',
    yourBirthDate: '',
    exPartnerName: '',
    exPartnerGender: '',
    phone: ''
  });
  
  const [showResult, setShowResult] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fortuneResult, setFortuneResult] = useState('');
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Create prompt for the API
      const prompt = `Generate a detailed ex-partner reading for a person with the following details:
      Your Name: ${formData.yourName}
      Your Gender: ${formData.yourGender}
      Your Birth Date: ${formData.yourBirthDate}
      Ex-Partner's Name: ${formData.exPartnerName}
      Ex-Partner's Gender: ${formData.exPartnerGender}
      
      Please provide insights about their past relationship, why it might have ended, what they can learn from it, and advice for moving forward. Format the response with appropriate headings and paragraphs.`;
      
      // Call the API
      const result = await generateFortune(prompt);
      setFortuneResult(result);
      setShowResult(true);
    } catch (error) {
      console.error('Error generating fortune:', error);
      setFortuneResult('An error occurred while generating your ex-partner reading. Please try again later.');
      setShowResult(true);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="section gradient-bg text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Ex-Partner Reading
            </h1>
            <p className="text-lg md:text-xl opacity-90 mb-8">
              By analyzing the energy connection between you and your ex-partner, we will provide insights about your past relationship, closure, and guidance for moving forward.
            </p>
          </div>
        </div>
      </section>
      
      {/* Form Section */}
      {!showResult ? (
        <section className="section bg-gray-light">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-bold mb-6 text-center">Enter Relationship Information</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b pb-4 mb-4">
                  <h3 className="text-xl font-semibold mb-4">Your Information</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="yourName" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                      <input
                        type="text"
                        id="yourName"
                        name="yourName"
                        value={formData.yourName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Enter your name"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="yourGender" className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                      <select
                        id="yourGender"
                        name="yourGender"
                        value={formData.yourGender}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="">Please select</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <label htmlFor="yourBirthDate" className="block text-sm font-medium text-gray-700 mb-1">Birth Date</label>
                    <input
                      type="date"
                      id="yourBirthDate"
                      name="yourBirthDate"
                      value={formData.yourBirthDate}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
                
                <div className="border-b pb-4 mb-4">
                  <h3 className="text-xl font-semibold mb-4">Ex-Partner Information</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="exPartnerName" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                      <input
                        type="text"
                        id="exPartnerName"
                        name="exPartnerName"
                        value={formData.exPartnerName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Enter ex-partner's name"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="exPartnerGender" className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                      <select
                        id="exPartnerGender"
                        name="exPartnerGender"
                        value={formData.exPartnerGender}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="">Please select</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    </div>
                  </div>
                </div>
                
                {/* <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter your phone number"
                  />
                </div> */}
                
                <div className="text-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary py-3 px-8 text-lg"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Calculating...
                      </span>
                    ) : 'Start Reading'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      ) : (
        <section className="section bg-gray-light">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-bold mb-6 text-center">Your Ex-Partner Reading</h2>
              
              <div className="mb-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
                <h3 className="text-xl font-semibold mb-4">Relationship Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-lg mb-2">Your Information</h4>
                    <div className="space-y-2">
                      <div>
                        <p className="text-sm text-gray-600">Name</p>
                        <p className="font-medium">{formData.yourName}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Gender</p>
                        <p className="font-medium">{formData.yourGender === 'male' ? 'Male' : 'Female'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Birth Date</p>
                        <p className="font-medium">{formData.yourBirthDate}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-lg mb-2">Ex-Partner Information</h4>
                    <div className="space-y-2">
                      <div>
                        <p className="text-sm text-gray-600">Name</p>
                        <p className="font-medium">{formData.exPartnerName}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Gender</p>
                        <p className="font-medium">{formData.exPartnerGender === 'male' ? 'Male' : 'Female'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="prose max-w-none">
                <div className="whitespace-pre-line" dangerouslySetInnerHTML={{ __html: fortuneResult.replace(/\n/g, '<br />') }} />
              </div>
              
              <div className="mt-10 text-center">
                <Link href="/fortune-calculation/ex-partner" className="btn-secondary py-2 px-6">
                  Start New Reading
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
      
      <Footer />
    </div>
  );
}
