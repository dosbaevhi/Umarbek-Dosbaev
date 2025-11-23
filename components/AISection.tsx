import React, { useState } from 'react';
import { Sparkles, Send, RefreshCw } from 'lucide-react';
import { generateSampleAnswer } from '../services/geminiService';
import Card from './Card';

const AISection: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [taskType, setTaskType] = useState<'writing_task_2' | 'speaking_part_2'>('writing_task_2');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    setResult('');
    
    const generatedText = await generateSampleAnswer(taskType, prompt);
    
    setResult(generatedText);
    setLoading(false);
  };

  return (
    <section id="ai-assistant" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-sm font-semibold mb-4">
            <Sparkles className="w-4 h-4" />
            Powered by Gemini AI
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-text mb-4">
            Instant Sample Generator
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Stuck on a topic? Enter an essay question or a cue card topic, and our AI examiner will generate a Band 9.0 sample answer for you to study.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Input Area */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6 h-full border-t-4 border-t-purple-500">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Task Type</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setTaskType('writing_task_2')}
                      className={`p-3 rounded-lg text-sm font-medium transition-all ${
                        taskType === 'writing_task_2' 
                        ? 'bg-brand-primary text-white shadow-md' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      Writing Task 2
                    </button>
                    <button
                      onClick={() => setTaskType('speaking_part_2')}
                      className={`p-3 rounded-lg text-sm font-medium transition-all ${
                        taskType === 'speaking_part_2' 
                        ? 'bg-brand-primary text-white shadow-md' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      Speaking Part 2
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {taskType === 'writing_task_2' ? 'Enter Essay Question' : 'Enter Cue Card Topic'}
                  </label>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder={taskType === 'writing_task_2' 
                      ? "Example: Some people say that music is a good way of bringing people of different cultures together..." 
                      : "Example: Describe a time when you helped someone..."}
                    className="w-full h-40 p-4 rounded-lg border border-gray-200 focus:ring-2 focus:ring-brand-primary focus:border-transparent resize-none text-gray-700 bg-gray-50"
                  />
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={loading || !prompt}
                  className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-white transition-all ${
                    loading || !prompt 
                    ? 'bg-gray-300 cursor-not-allowed' 
                    : 'bg-brand-accent hover:bg-yellow-500 text-brand-text shadow-lg transform hover:-translate-y-0.5'
                  }`}
                >
                  {loading ? <RefreshCw className="animate-spin w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
                  {loading ? 'Generating...' : 'Generate Sample'}
                </button>
              </div>
            </Card>
          </div>

          {/* Output Area */}
          <div className="lg:col-span-3">
             <Card className="h-full min-h-[400px] p-8 bg-gray-50 relative">
                {!result && !loading && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 p-6 text-center">
                    <Send className="w-12 h-12 mb-4 opacity-20" />
                    <p>Your Band 9 sample answer will appear here.</p>
                  </div>
                )}
                
                {loading && (
                   <div className="absolute inset-0 flex flex-col items-center justify-center text-brand-primary p-6">
                     <div className="w-12 h-12 border-4 border-brand-primary border-t-transparent rounded-full animate-spin mb-4"></div>
                     <p className="font-medium animate-pulse">Consulting the examiner...</p>
                   </div>
                )}

                {result && !loading && (
                  <div className="prose prose-blue max-w-none">
                    <h3 className="text-brand-primary font-bold text-xl mb-4 border-b pb-2">
                      Generated Band 9 Sample
                    </h3>
                    <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                      {result}
                    </div>
                  </div>
                )}
             </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AISection;