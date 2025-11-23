import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import { LatestLessonsSection, WritingSection, SpeakingSection, StudyPlanSection } from './components/Sections';
import AISection from './components/AISection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#1A202C]">
      <Header />
      <main>
        <Hero />
        <LatestLessonsSection />
        <WritingSection />
        <SpeakingSection />
        <StudyPlanSection />
        <AISection />
      </main>
      <Footer />
    </div>
  );
}

export default App;