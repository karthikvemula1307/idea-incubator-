import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Users, Shield, Lightbulb } from 'lucide-react';

const Landing = () => {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="text-center pt-12 space-y-6 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900">
          Where Big Ideas Find <span className="text-primary-600">Great Minds.</span>
        </h1>
        <p className="text-xl text-slate-600 leading-relaxed">
          The all-in-one incubator for students and mentors to collaborate on 
          breakthrough research and innovative projects. Turn your "what if" into a reality.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
          <Link to="/signup" className="btn btn-primary px-8 py-4 text-lg flex items-center justify-center gap-2">
            Get Started <ArrowRight size={20} />
          </Link>
          <Link to="/projects" className="btn btn-secondary px-8 py-4 text-lg">
            Browse Projects
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
        <div className="space-y-2">
          <p className="text-4xl font-bold text-primary-600">500+</p>
          <p className="text-slate-500 font-medium font-medium">Idea Incubation Projects</p>
        </div>
        <div className="space-y-2">
          <p className="text-4xl font-bold text-primary-600">120+</p>
          <p className="text-slate-500 font-medium">Expert Mentors</p>
        </div>
        <div className="space-y-2">
          <p className="text-4xl font-bold text-primary-600">2.5k</p>
          <p className="text-slate-500 font-medium">Student Collaborators</p>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-4">
          <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center">
            <Lightbulb size={24} />
          </div>
          <h3 className="text-xl font-bold">Idea Incubator</h3>
          <p className="text-slate-600">Publish your research proposals and find initial feedback from subject matter experts.</p>
        </div>
        <div className="space-y-4">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
            <Users size={24} />
          </div>
          <h3 className="text-xl font-bold">Skill Matching</h3>
          <p className="text-slate-600">Find collaborators whose skills complement yours automatically using our matchmaking engine.</p>
        </div>
        <div className="space-y-4">
          <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
            <Zap size={24} />
          </div>
          <h3 className="text-xl font-bold">Agile Execution</h3>
          <p className="text-slate-600">Manage tasks, share progress, and receive structured feedback all in one workspace.</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-900 rounded-3xl p-12 text-center text-white relative overflow-hidden">
        <div className="relative z-10 space-y-6">
          <h2 className="text-3xl font-bold">Ready to make an impact?</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Join a community of forward-thinking researchers and build the next big thing together.</p>
          <Link to="/signup" className="btn bg-white text-slate-900 hover:bg-slate-100 px-8 py-3 inline-block">
            Join the Community
          </Link>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <Shield size={160} />
        </div>
      </section>
    </div>
  );
};

export default Landing;
