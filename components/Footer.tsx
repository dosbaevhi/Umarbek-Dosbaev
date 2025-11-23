import React from 'react';
import { GraduationCap, Instagram, Twitter, Youtube, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-brand-text text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <GraduationCap className="h-8 w-8 text-brand-accent" />
              <span className="font-bold text-2xl tracking-tight">
                IELTS by d0sbaev
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Helping students around the world achieve their dream scores with clear, actionable advice and modern tools.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-brand-accent">Sections</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#writing" className="hover:text-white transition-colors">Writing Task 1 & 2</a></li>
              <li><a href="#speaking" className="hover:text-white transition-colors">Speaking Cue Cards</a></li>
              <li><a href="#vocabulary" className="hover:text-white transition-colors">Vocabulary Lists</a></li>
              <li><a href="#plans" className="hover:text-white transition-colors">Study Plans</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-brand-accent">Resources</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Band Score Calculator</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Downloadable Sheets</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Book Recommendations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-brand-accent">Connect</h4>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-brand-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-brand-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-brand-primary transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
            <div className="flex items-center text-gray-400 text-sm">
              <Mail className="w-4 h-4 mr-2" />
              contact@ieltsbyd0sbaev.com
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} IELTS by d0sbaev. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;