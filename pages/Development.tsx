
import React, { useState } from 'react';
import { LESSONS } from '../constants';
import { useLanguage } from '../LanguageContext';
import { UI_TRANSLATIONS } from '../translations';

const Development: React.FC = () => {
  const { language } = useLanguage();
  const t = UI_TRANSLATIONS[language].dev;
  const [selectedLesson, setSelectedLesson] = useState(LESSONS[0]);

  const handleNextLesson = () => {
    const currentIndex = LESSONS.findIndex((l) => l.id === selectedLesson.id);
    const nextIndex = (currentIndex + 1) % LESSONS.length;
    setSelectedLesson(LESSONS[nextIndex]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Sidebar Lessons List */}
          <aside className="w-full lg:w-1/3">
            <h2 className="text-2xl font-black mb-8 gold-text uppercase tracking-tighter">{t.sidebarTitle}</h2>
            <div className="space-y-3">
              {LESSONS.map((lesson) => (
                <button
                  key={lesson.id}
                  onClick={() => setSelectedLesson(lesson)}
                  className={`w-full text-left p-4 rounded-xl transition-all flex items-center gap-4 ${
                    selectedLesson.id === lesson.id 
                      ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20' 
                      : 'bg-zinc-900 text-gray-400 hover:bg-zinc-800'
                  }`}
                >
                  <span className="text-xl">{lesson.icon}</span>
                  <div>
                    <p className={`text-xs font-bold uppercase tracking-widest ${selectedLesson.id === lesson.id ? 'text-black/60' : 'gold-text'}`}>
                      {lesson.category[language]}
                    </p>
                    <h3 className="font-bold">{lesson.title[language]}</h3>
                  </div>
                </button>
              ))}
            </div>
          </aside>

          {/* Lesson Content Area */}
          <main className="w-full lg:w-2/3">
            <div className="glass p-8 md:p-12 rounded-3xl min-h-[600px] flex flex-col">
              <div className="flex items-center gap-3 mb-8">
                <span className="text-4xl">{selectedLesson.icon}</span>
                <div>
                  <span className="text-xs font-bold gold-text uppercase tracking-widest">{selectedLesson.category[language]}</span>
                  <h1 className="text-3xl md:text-5xl font-black">{selectedLesson.title[language]}</h1>
                </div>
              </div>
              
              <div className="prose prose-invert max-w-none flex-grow">
                <p className="text-xl text-gray-300 leading-relaxed mb-8">
                  {selectedLesson.content[language]}
                </p>
                <div className="bg-zinc-900/50 p-6 rounded-xl border border-white/5 mb-8">
                  <h4 className="text-amber-500 font-bold mb-2 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    {t.actionTitle}
                  </h4>
                  <p className="text-gray-400 text-sm">
                    {selectedLesson.action[language]}
                  </p>
                </div>
              </div>

              <div className="mt-auto pt-12 flex justify-between items-center border-t border-white/10">
                <p className="text-gray-500 text-xs italic">{t.footerLabel}</p>
                <button 
                  onClick={handleNextLesson}
                  className="gold-text font-bold text-sm hover:underline flex items-center gap-2 group"
                >
                  {t.nextBtn}
                  <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Development;
