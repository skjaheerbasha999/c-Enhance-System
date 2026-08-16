import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, BookOpen, Code, Trophy, Bell, Award } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      step: '01',
      icon: UserPlus,
      title: 'Sign Up',
      description: 'Create your secure account and enter basic profile details in under 2 minutes.',
    },
    {
      step: '02',
      icon: BookOpen,
      title: 'Select Education',
      description: 'Select UG or PG, select branch, year, semester, and choose active courses.',
    },
    {
      step: '03',
      icon: Code,
      title: 'Add Skill Proofs',
      description: 'Link your GitHub profiles, coding channels, and upload cert credentials.',
    },
    {
      step: '04',
      icon: Trophy,
      title: 'Track Daily Progress',
      description: 'Complete daily tasks, log updates, and watch your streak counter rise.',
    },
    {
      step: '05',
      icon: Bell,
      title: 'Get Reminders',
      description: 'Receive SMS, WhatsApp, or email reminders if you fall behind on streaks.',
    },
    {
      step: '06',
      icon: Award,
      title: 'Improve Yourself',
      description: 'Review custom growth metrics across academics, skills, and wellness in one hub.',
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.06,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' }
    },
  };

  return (
    <section id="how-it-works" className="py-20 relative bg-main-bg border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="px-3 py-1 text-xs font-semibold tracking-wider text-teal-600 dark:text-teal-400 uppercase bg-teal-500/10 border border-teal-500/20 rounded-md inline-block mb-3">
            Methodology
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-main tracking-tight leading-tight">
            Setting up your path <br />
            <span className="text-teal-600 dark:text-teal-400">is simple & intuitive.</span>
          </h2>
          <p className="mt-3 text-text-muted text-base md:text-lg">
            Follow these six steps to establish your profile and unlock complete visibility into your overall progression.
          </p>
        </div>

        {/* Steps Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.step}
                variants={cardVariants}
                className="relative rounded-xl p-6 md:p-8 border border-slate-200 dark:border-slate-800 flex flex-col items-start bg-card-bg shadow-sm"
              >
                {/* Numeric background badge */}
                <div className="absolute top-4 right-4 text-3xl font-bold text-slate-300 dark:text-slate-700 font-display select-none">
                  {step.step}
                </div>

                {/* Icon wrapper */}
                <div className="w-11 h-11 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5" />
                </div>

                {/* Heading */}
                <h3 className="text-lg font-bold text-text-main mb-2">
                  {step.title}
                </h3>
                
                {/* Description */}
                <p className="text-text-muted text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
