import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative bg-gradient-to-br from-[#EBF4FF] to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 flex flex-col lg:flex-row items-center">
        
        {/* Text Content */}
        <div className="lg:w-1/2 text-center lg:text-left z-10">
          <div className="inline-block bg-blue-100 text-brand-primary px-4 py-1 rounded-full text-sm font-semibold mb-6 tracking-wide uppercase">
            Your Road to Band 8.0+
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-text leading-tight mb-6">
            Improve Your IELTS Score with <span className="text-brand-primary">Simple Guides</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Access free lessons, high-scoring samples, essential vocabulary, and structured study plans designed by experts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a 
              href="#plans" 
              className="inline-flex items-center justify-center bg-brand-primary text-white px-8 py-4 rounded-lg font-bold text-lg shadow-lg hover:bg-blue-700 transition-all transform hover:-translate-y-1"
            >
              Start Learning
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a 
              href="#ai-assistant" 
              className="inline-flex items-center justify-center bg-white text-brand-primary border-2 border-brand-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-all"
            >
              Try AI Assistant
            </a>
          </div>
        </div>

        {/* Decorative Element / Image Placeholder */}
        <div className="lg:w-1/2 mt-16 lg:mt-0 relative">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500">
             <img 
                src="https://picsum.photos/800/600" 
                alt="Students studying" 
                className="w-full h-auto object-cover"
             />
             <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
               <p className="text-white font-semibold text-lg">Join thousands of successful students.</p>
             </div>
          </div>
          {/* Background decoration blobs */}
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-secondary opacity-10 rounded-full blur-3xl -z-10"></div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-brand-accent opacity-20 rounded-full blur-3xl -z-10"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;