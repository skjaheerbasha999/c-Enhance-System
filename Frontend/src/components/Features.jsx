import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code2, BookOpen, Heart, Clock, BarChart3 } from 'lucide-react';
import FeatureCard from './FeatureCard';

export default function Features() {
  const featuresData = [
    {
      icon: GraduationCap,
      title: 'Education',
      description: 'Select UG or PG, choose your branch, explore related courses, and track academic growth seamlessly in one neat interface.',
      badgeColor: 'cyan',
    },
    {
      icon: Code2,
      title: 'Skill Enhancement',
      description: 'Connect coding profiles (GitHub, LeetCode), upload projects, aggregate certificates, and track daily skill milestones using active streaks.',
      badgeColor: 'purple',
    },
    {
      icon: BookOpen,
      title: 'Examination',
      description: 'Configure targets, import exam syllabus, generate custom study timelines, and track overall semester GPA/grades.',
      badgeColor: 'cyan',
    },
    {
      icon: Heart,
      title: 'Health Habit Tracker',
      description: 'Monitor sleep schedules, log water intake, track screen time, measure stress indexes, and balance a healthy academic lifestyle.',
      badgeColor: 'purple',
    },
    {
      icon: Clock,
      title: 'Time Management',
      description: 'Build daily timetables, log weekly goals, set recurring focus intervals, and receive automatic reminders for deadlines.',
      badgeColor: 'cyan',
    },
    {
      icon: BarChart3,
      title: 'Progress Dashboard',
      description: 'Visualize your combined index growth scores, track daily streaks, view weekly analytics, and receive customized monthly reports.',
      badgeColor: 'purple',
    },
  ];

  const headerVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <section id="features" className="py-20 relative bg-main-bg border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <motion.div 
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="px-3 py-1 text-xs font-semibold tracking-wider text-teal-600 dark:text-teal-400 uppercase bg-teal-500/10 border border-teal-500/20 rounded-md inline-block mb-3">
            Core Features
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-main tracking-tight leading-tight">
            Everything you need to succeed, <br />
            <span className="text-teal-600 dark:text-teal-400">in one unified platform.</span>
          </h2>
          <p className="mt-3 text-text-muted text-base md:text-lg leading-relaxed">
            Consolidate your academic progress, tech competencies, physical wellness, and daily agendas in a single dashboard.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuresData.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              index={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              badgeColor={feature.badgeColor}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
