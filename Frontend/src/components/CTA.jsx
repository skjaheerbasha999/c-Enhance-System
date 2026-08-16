import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section id="cta" className="py-20 relative bg-main-bg transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="rounded-2xl bg-card-bg p-8 md:p-12 border border-slate-200 dark:border-slate-800 text-center flex flex-col items-center gap-5 shadow-sm"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-main leading-tight max-w-2xl font-display">
            Start building your <br />
            <span className="text-teal-600 dark:text-teal-400">better student routine today.</span>
          </h2>

          <p className="text-text-muted text-base md:text-lg max-w-xl leading-relaxed">
            Track your skills, exams, health habits, and time allocation in one simple dashboard. Join growth-focused students today.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-2 w-full justify-center">
            <Link to="/signup" className="w-full sm:w-auto">
              <button className="w-full inline-flex items-center justify-center rounded-lg px-6 py-3.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 transition-colors gap-2 cursor-pointer shadow-sm focus:outline-none">
                <span>Get Started Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
            
            <Link to="/dashboard" className="w-full sm:w-auto">
              <button className="w-full inline-flex items-center justify-center rounded-lg px-6 py-3.5 text-sm font-semibold border border-slate-300 dark:border-slate-700 text-text-main bg-card-bg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer">
                Explore Demo Platform
              </button>
            </Link>
          </div>

          <div className="text-xs text-text-muted mt-1">
            No credit card required. Free setup for students.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
