'use client';

import React, { useState } from 'react';
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { generateFortune } from '@/utils/openai';

export default function NameAnalysis() {
  const [formData, setFormData] = useState({
    analysisType: 'analyze',
    name: '',
    gender: '',
    birthDate: '',
    lastName: '',
    namePreference: '',
    phone: ''
  });
  
  const [showResult, setShowResult] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fortuneResult, setFortuneResult] = useState('');
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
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
      // Create prompt for the API based on analysis type
      let prompt = '';
      
      if (formData.analysisType === 'analyze') {
        prompt = `Generate a detailed name analysis for a person with the following details:
        Name: ${formData.name}
        Gender: ${formData.gender}
        Birth Date: ${formData.birthDate}
        
        Please provide insights about the meaning of their name, how it influences their personality and life path, and any numerological or energetic aspects of the name. Format the response with appropriate headings and paragraphs.`;
      } else {
        prompt = `Generate 5 name suggestions for a person with the following details:
        Gender: ${formData.gender}
        Birth Date: ${formData.birthDate}
        Last Name: ${formData.lastName}
        Name Preferences: ${formData.namePreference}
        
        For each suggested name, please provide:
        1. The full name (first name + last name)
        2. The meaning and origin of the name
        3. How the name might influence the person's life
        4. The energetic qualities of the name
        
        Format the response with appropriate headings and paragraphs.`;
      }
      
      // Call the API
      const result = await generateFortune(prompt);
      setFortuneResult(result);
      setShowResult(true);
    } catch (error) {
      console.error('Error generating fortune:', error);
      setFortuneResult('An error occurred while generating your name analysis. Please try again later.');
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
              Name Analysis & Creation
            </h1>
            <p className="text-lg md:text-xl opacity-90 mb-8">
              Analyze the energy and influence of your name, or create a new name with powerful energy to help you start a new chapter in life.
            </p>
          </div>
        </div>
      </section>
      
      {/* Form Section */}
      {!showResult ? (
        <section className="section bg-gray-light">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-bold mb-6 text-center">Enter Information</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Service Type</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="relative">
                      <input
                        type="radio"
                        id="analyze"
                        name="analysisType"
                        value="analyze"
                        checked={formData.analysisType === 'analyze'}
                        onChange={handleChange}
                        className="hidden peer"
                      />
                      <label
                        htmlFor="analyze"
                        className="block w-full p-4 text-center border rounded-lg cursor-pointer peer-checked:border-primary peer-checked:bg-primary-light"
                      >
                        Name Analysis
                      </label>
                    </div>
                    
                    <div className="relative">
                      <input
                        type="radio"
                        id="create"
                        name="analysisType"
                        value="create"
                        checked={formData.analysisType === 'create'}
                        onChange={handleChange}
                        className="hidden peer"
                      />
                      <label
                        htmlFor="create"
                        className="block w-full p-4 text-center border rounded-lg cursor-pointer peer-checked:border-primary peer-checked:bg-primary-light"
                      >
                        Name Creation
                      </label>
                    </div>
                  </div>
                </div>
                
                {formData.analysisType === 'analyze' ? (
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name to Analyze</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Enter your full name"
                    />
                  </div>
                ) : (
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Enter your last name"
                    />
                  </div>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                    <select
                      id="gender"
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Please select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="birthDate" className="block text-sm font-medium text-gray-700 mb-1">Birth Date</label>
                    <input
                      type="date"
                      id="birthDate"
                      name="birthDate"
                      value={formData.birthDate}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
                
                {formData.analysisType === 'create' && (
                  <div>
                    <label htmlFor="namePreference" className="block text-sm font-medium text-gray-700 mb-1">Name Preferences</label>
                    <textarea
                      id="namePreference"
                      name="namePreference"
                      value={formData.namePreference}
                      onChange={handleChange}
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Describe any preferences for the name (e.g., starting letter, meaning, cultural background)"
                    ></textarea>
                  </div>
                )}
                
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
                        {formData.analysisType === 'analyze' ? 'Analyzing...' : 'Creating...'}
                      </span>
                    ) : (formData.analysisType === 'analyze' ? 'Analyze Name' : 'Create Name')}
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
              <h2 className="text-2xl font-bold mb-6 text-center">
                {formData.analysisType === 'analyze' ? 'Your Name Analysis' : 'Your Name Suggestions'}
              </h2>
              
              <div className="mb-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
                <h3 className="text-xl font-semibold mb-4">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    {formData.analysisType === 'analyze' ? (
                      <div>
                        <p className="text-sm text-gray-600">Name</p>
                        <p className="font-medium">{formData.name}</p>
                      </div>
                    ) : (
                      <div>
                        <p className="text-sm text-gray-600">Last Name</p>
                        <p className="font-medium">{formData.lastName}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-sm text-gray-600">Gender</p>
                      <p className="font-medium">{formData.gender === 'male' ? 'Male' : 'Female'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Birth Date</p>
                      <p className="font-medium">{formData.birthDate}</p>
                    </div>
                  </div>
                  {formData.analysisType === 'create' && (
                    <div className="space-y-2">
                      <div>
                        <p className="text-sm text-gray-600">Name Preferences</p>
                        <p className="font-medium">{formData.namePreference || 'None specified'}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="prose max-w-none">
                <div className="whitespace-pre-line" dangerouslySetInnerHTML={{ __html: fortuneResult.replace(/\n/g, '<br />') }} />
              </div>
              
              <div className="mt-10 text-center">
                <Link href="/fortune-calculation/naming" className="btn-secondary py-2 px-6">
                  Start New {formData.analysisType === 'analyze' ? 'Analysis' : 'Creation'}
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
