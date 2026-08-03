import React from 'react';
import { education } from '../data/portfolioData';

const Education = () => (
  <section id="education" className="bg-white pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px]">
    <div className="max-w-6xl mx-auto relative z-10">
      <div data-aos="fade-up" className="mb-16 text-center">
        <div className="inline-block border border-gray-300 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-6 bg-white">Academic Foundation</div>
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4 uppercase">Education & Achievements</h2>
        <p className="text-gray-500 text-base md:text-lg max-w-xl mx-auto leading-relaxed">The academic and problem-solving foundation behind my engineering work.</p>
      </div>
      <div data-aos="fade-up" data-aos-delay="150" className="max-w-4xl mx-auto bg-[#111111] rounded-3xl p-8 md:p-12 text-white border border-black shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 pb-8 border-b border-white/10">
          <div><p className="text-red-400 text-xs font-black uppercase tracking-[0.2em] mb-3">{education.graduation}</p><h3 className="text-2xl md:text-3xl font-black">{education.degree}</h3><p className="text-white/60 mt-2 text-lg">{education.institution}</p></div>
          <div className="rounded-2xl bg-white/10 px-6 py-4 text-center shrink-0"><p className="text-xs uppercase tracking-widest text-white/50">GPA</p><p className="text-3xl font-black text-white">{education.cgpa}</p></div>
        </div>
        <div className="grid md:grid-cols-3 gap-5 mt-8">
          {education.highlights.map((highlight, index) => <div key={highlight} data-aos="fade-up" data-aos-delay={String(250 + index * 100)} className="rounded-2xl bg-white/5 border border-white/10 p-5 text-sm leading-relaxed text-white/80 font-medium">{highlight}</div>)}
        </div>
      </div>
    </div>
  </section>
);

export default Education;
