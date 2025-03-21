'use client';

import React, { useState, ReactNode } from 'react';

interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'date' | 'time' | 'select' | 'textarea';
  placeholder?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
  rows?: number;
}

interface FortuneFormProps {
  title: string;
  fields: FormField[];
  onSubmit: (formData: Record<string, string>) => void;
  isSubmitting: boolean;
}

export default function FortuneForm({ title, fields, onSubmit, isSubmitting }: FortuneFormProps) {
  const [formData, setFormData] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const renderField = (field: FormField) => {
    const { name, label, type, placeholder, required = false, options = [], rows = 4 } = field;
    
    switch (type) {
      case 'select':
        return (
          <div key={name}>
            <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <select
              id={name}
              name={name}
              value={formData[name] || ''}
              onChange={handleChange}
              required={required}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">{placeholder || '请选择'}</option>
              {options.map(option => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
        );
      case 'textarea':
        return (
          <div key={name}>
            <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <textarea
              id={name}
              name={name}
              value={formData[name] || ''}
              onChange={handleChange}
              required={required}
              rows={rows}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder={placeholder}
            ></textarea>
          </div>
        );
      default:
        return (
          <div key={name}>
            <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <input
              type={type}
              id={name}
              name={name}
              value={formData[name] || ''}
              onChange={handleChange}
              required={required}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder={placeholder}
            />
          </div>
        );
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-8">
      <h2 className="text-2xl font-bold mb-6 text-center">{title}</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {fields.map((field, index) => {
          // If two consecutive fields should be in the same row
          if (index % 2 === 0 && index + 1 < fields.length && 
              !['textarea'].includes(fields[index].type) && 
              !['textarea'].includes(fields[index + 1].type)) {
            return (
              <div key={`row-${index}`} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {renderField(fields[index])}
                {renderField(fields[index + 1])}
              </div>
            );
          } 
          // Skip if this field was already rendered as part of a pair
          else if (index % 2 === 1 && index - 1 >= 0 && 
                  !['textarea'].includes(fields[index - 1].type) && 
                  !['textarea'].includes(fields[index].type)) {
            return null;
          }
          // Render single field
          else {
            return renderField(field);
          }
        })}
        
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
                正在测算中...
              </span>
            ) : '开始测算'}
          </button>
        </div>
      </form>
    </div>
  );
}
