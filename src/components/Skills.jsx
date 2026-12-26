import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { TECHNICAL_SKILLS } from '../data/portfolioData';
import ProjectWorkflowTree from './ui/projec-t-workflow-tree';

const nodeToCategory = {
  client: 'ALL',
  task: 'Programming',
  notes: 'Tools',
  subtasks: 'Frontend',
  subtask1: 'Backend',
  rolesPill: 'ALL',
  pm: 'Database',
  ux: 'Deployment',
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const categories = ['ALL', ...TECHNICAL_SKILLS.map((c) => c.category)];

  return (
    <section id="skills" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#050505] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="ambient-glow-amber top-1/4 right-0" />
      <div className="ambient-glow-gold bottom-10 left-0" />
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#101010] border border-[#D4AF37]/30 text-xs font-mono text-[#D4AF37] uppercase tracking-widest mb-3"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Workflow Tree</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-display font-bold text-white mb-4"
          >
            TECHNICAL <span className="gold-gradient-text">SKILLS</span>
          </motion.h2>

          <p className="text-sm sm:text-base text-[#A0A0A0] max-w-2xl mx-auto">
            Practical development stack across programming languages, modern client-side interfaces, server systems, databases, and deployment pipelines. Drag any node or select a category below.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-medium tracking-wide transition-all duration-300 font-mono ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#F5A623] text-black font-semibold shadow-[0_0_20px_rgba(212,175,55,0.4)]'
                    : 'bg-[#101010] text-[#A0A0A0] border border-white/5 hover:border-[#D4AF37]/30 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Interactive Project Workflow Tree */}
        <ProjectWorkflowTree
          clientName="Engineering Stack"
          onboardedDate="21 Technologies"
          taskTitle="Programming"
          notesUpdated="5 Tools"
          subtaskTitle="Backend"
          animateFlow
          interactive
          showGrid
          theme="dark"
          selectedCategory={selectedCategory}
          skillGroups={TECHNICAL_SKILLS}
          onNodeSelect={(nodeId) => {
            if (!nodeId) {
              setSelectedCategory('ALL');
              return;
            }
            const mapped = nodeToCategory[nodeId];
            if (mapped) setSelectedCategory(mapped);
          }}
        />
      </div>
    </section>
  );
}
