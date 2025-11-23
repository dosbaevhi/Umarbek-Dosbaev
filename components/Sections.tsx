import React from 'react';
import { LATEST_LESSONS, WRITING_SAMPLES, STUDY_PLAN_30_DAYS } from '../constants';
import Card from './Card';
import { CheckCircle, ChevronRight, FileText, Clock, Calendar } from 'lucide-react';

export const LatestLessonsSection: React.FC = () => (
  <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex justify-between items-end mb-8">
      <div>
        <h2 className="text-3xl font-bold text-brand-text">Latest Lessons</h2>
        <p className="text-gray-500 mt-2">Fresh content updated weekly</p>
      </div>
      <a href="#" className="hidden sm:flex items-center text-brand-primary font-semibold hover:text-blue-800">
        View All <ChevronRight className="w-4 h-4 ml-1" />
      </a>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {LATEST_LESSONS.map((lesson, idx) => (
        <Card key={idx} className="p-6 hover:-translate-y-1 transition-transform cursor-pointer border-t-4 border-t-brand-secondary">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-blue-50 p-3 rounded-lg">
              {lesson.icon}
            </div>
          </div>
          <span className="text-xs font-bold tracking-wider text-brand-secondary uppercase">{lesson.category}</span>
          <h3 className="font-bold text-lg text-brand-text mt-2 mb-2 line-clamp-2">{lesson.title}</h3>
          <p className="text-gray-600 text-sm line-clamp-3">{lesson.description}</p>
        </Card>
      ))}
    </div>
  </section>
);

export const WritingSection: React.FC = () => (
  <section id="writing" className="py-20 bg-brand-bg">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold text-brand-text">IELTS Writing Mastery</h2>
        <p className="text-gray-600 mt-2">Templates, vocabulary, and high-scoring samples.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Left Column: Key Skills */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-brand-primary mb-4">Key Skills for Band 7+</h3>
          <ul className="space-y-4">
            {[
              "Coherence & Cohesion: Using linking words effectively",
              "Task Response: Fully addressing the prompt",
              "Lexical Resource: Avoiding repetition",
              "Grammar: Mixing simple and complex sentences"
            ].map((item, i) => (
              <li key={i} className="flex items-center bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <CheckCircle className="w-5 h-5 text-brand-secondary mr-3 flex-shrink-0" />
                <span className="text-gray-700 font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Samples */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-brand-primary mb-4">Featured Samples</h3>
          {WRITING_SAMPLES.map((sample) => (
            <Card key={sample.id} className="p-6 cursor-pointer group">
              <div className="flex justify-between items-start mb-2">
                <span className="bg-brand-accent text-brand-text text-xs font-bold px-2 py-1 rounded">
                  Band {sample.band}
                </span>
                <div className="flex gap-2">
                  {sample.tags.map(tag => (
                    <span key={tag} className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{tag}</span>
                  ))}
                </div>
              </div>
              <h4 className="text-lg font-bold text-gray-800 group-hover:text-brand-primary transition-colors">
                {sample.title}
              </h4>
              <p className="text-gray-600 text-sm mt-2 line-clamp-2">{sample.content}</p>
              <div className="mt-4 flex items-center text-brand-primary text-sm font-medium">
                <FileText className="w-4 h-4 mr-1" /> Read full essay
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export const SpeakingSection: React.FC = () => (
  <section id="speaking" className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
            <h2 className="text-3xl font-bold text-brand-text mb-6">IELTS Speaking</h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Don't memorize answers. Learn to speak naturally with our topic-based vocabulary lists and strategy guides for all three parts of the speaking test.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['Part 1: Introduction', 'Part 2: Cue Cards', 'Part 3: Discussion', 'Fluency Hacks'].map((item, i) => (
                <div key={i} className="p-4 border border-gray-200 rounded-lg hover:border-brand-primary hover:bg-blue-50 transition-colors cursor-pointer text-center sm:text-left">
                  <h4 className="font-bold text-brand-text">{item}</h4>
                </div>
              ))}
            </div>
        </div>
        <div className="bg-gray-100 rounded-2xl p-8 relative">
           {/* Stylized decorative card representing a cue card */}
           <div className="bg-white p-8 rounded-xl shadow-lg transform -rotate-1">
              <h3 className="text-gray-400 uppercase text-xs font-bold tracking-widest mb-2">Cue Card</h3>
              <h4 className="text-xl font-bold text-gray-900 mb-4">Describe a book you recently read</h4>
              <ul className="space-y-2 text-gray-600 list-disc pl-5">
                <li>What kind of book it is</li>
                <li>Who wrote it</li>
                <li>What it is about</li>
                <li>Explain why you liked it</li>
              </ul>
           </div>
           <div className="absolute -bottom-4 -right-4 bg-brand-secondary text-white py-2 px-6 rounded-lg shadow-lg font-bold">
             See Sample Answer
           </div>
        </div>
      </div>
    </div>
  </section>
);

export const StudyPlanSection: React.FC = () => (
  <section id="plans" className="py-20 bg-brand-primary text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl font-bold mb-4">Structured Study Plans</h2>
      <p className="text-blue-100 mb-12 max-w-2xl mx-auto">
        Success comes from consistency. Choose a plan that fits your schedule and follow it day by day.
      </p>

      <div className="overflow-x-auto pb-8 hide-scrollbar">
        <div className="flex md:justify-center gap-6 min-w-max px-4">
          {/* 30 Day Plan Highlight */}
          <Card className="w-80 bg-white text-left flex-shrink-0 transform hover:-translate-y-2 transition-transform border-0">
             <div className="p-6 border-b border-gray-100">
               <div className="flex items-center justify-between mb-4">
                 <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-full">Recommended</span>
                 <Calendar className="text-gray-400 w-5 h-5" />
               </div>
               <h3 className="text-2xl font-bold text-gray-900">30-Day Intensive</h3>
               <p className="text-gray-500 mt-1 text-sm">For students with a month before the test.</p>
             </div>
             <div className="p-6 space-y-4">
               {STUDY_PLAN_30_DAYS.slice(0, 4).map((step, i) => (
                 <div key={i} className="flex items-start">
                    <div className="bg-blue-50 p-2 rounded-full mr-3 mt-0.5">
                      <Clock className="w-3 h-3 text-brand-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500">{step.day}</p>
                      <p className="text-sm font-bold text-gray-800">{step.activity}</p>
                      <p className="text-xs text-gray-500">{step.focus}</p>
                    </div>
                 </div>
               ))}
             </div>
             <div className="p-4 bg-gray-50 text-center">
                <button className="text-brand-primary font-bold text-sm hover:underline">View Full Schedule</button>
             </div>
          </Card>

          {/* Other Plans */}
          <Card className="w-80 bg-white/10 backdrop-blur-lg border border-white/20 text-white text-left flex-shrink-0">
             <div className="p-6 h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-2">2-Month General</h3>
                  <p className="text-blue-100 text-sm mb-6">A relaxed pace focusing on improving general English level alongside exam skills.</p>
                  <ul className="space-y-3 text-sm text-blue-50">
                    <li className="flex items-center"><div className="w-1.5 h-1.5 bg-brand-accent rounded-full mr-2"></div>Grammar building</li>
                    <li className="flex items-center"><div className="w-1.5 h-1.5 bg-brand-accent rounded-full mr-2"></div>Topic vocabulary</li>
                    <li className="flex items-center"><div className="w-1.5 h-1.5 bg-brand-accent rounded-full mr-2"></div>Weekly essays</li>
                  </ul>
                </div>
                <button className="mt-8 w-full bg-white text-brand-primary py-2 rounded-lg font-bold text-sm">Download PDF</button>
             </div>
          </Card>
        </div>
      </div>
    </div>
  </section>
);