import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Search, AlertCircle } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center space-y-8 max-w-lg mx-auto">
      <div className="p-6 bg-amber-50 rounded-full text-amber-500 animate-bounce">
        <AlertCircle size={64} />
      </div>
      <div className="space-y-4">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Idea Lost in Space?</h1>
        <p className="text-xl text-slate-500 leading-relaxed">
          The research page you're looking for doesn't exist or has been archived. 
          Let's get you back on track.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-4 w-full">
        <Link to="/" className="btn btn-primary flex-grow flex items-center justify-center gap-2">
          <Home size={18} />
          Back to Home
        </Link>
        <Link to="/projects" className="btn btn-secondary flex-grow flex items-center justify-center gap-2">
          <Search size={18} />
          Browse Projects
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
