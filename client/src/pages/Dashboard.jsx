import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { Search, Filter, Plus, Users, Clock, Tag } from 'lucide-react';

const Dashboard = () => {
  const { userInfo } = useAuth();
  const [projects, setProjects] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ keyword: '', tag: '', status: '' });

  useEffect(() => {
    fetchProjects();
    if (userInfo) fetchRecommended();
  }, [filters]);

  const fetchProjects = async () => {
    try {
      const { data } = await api.get('/projects', { params: filters });
      setProjects(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching projects', error);
      setLoading(false);
    }
  };

  const fetchRecommended = async () => {
    try {
      const { data } = await api.get('/projects/recommended');
      setRecommended(data);
    } catch (error) {
      console.error('Error fetching recommended projects', error);
    }
  };

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Research Hub</h1>
          <p className="text-slate-500 mt-1">Discover breakthrough ideas or start your own research journey.</p>
        </div>
        <Link to="/create-project" className="btn btn-primary shadow-lg shadow-primary-500/20 flex items-center gap-2 self-start md:self-center px-6">
          <Plus size={20} />
          <span>New Project Idea</span>
        </Link>
      </div>

      {userInfo && recommended.length > 0 && !filters.keyword && !filters.tag && !filters.status && (
        <section className="space-y-6">
          <div className="flex items-center gap-2 text-primary-600 font-bold uppercase tracking-wider text-xs">
            <Zap size={14} className="fill-current" />
            Recommended for You
          </div>
          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
            {recommended.map(proj => (
              <Link 
                key={proj._id} 
                to={`/projects/${proj._id}`}
                className="bg-white border border-slate-100 rounded-2xl p-6 min-w-[300px] shadow-sm hover:shadow-md transition-all border-l-4 border-l-primary-500"
              >
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 mb-2">
                  <Folder size={12} />
                  MATCHED BY SKILLS
                </div>
                <h4 className="font-bold text-slate-800 mb-2 line-clamp-1">{proj.title}</h4>
                <p className="text-xs text-slate-500 line-clamp-2">{proj.description}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="relative flex-grow w-full">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
          <input
            type="text"
            className="input pl-10"
            placeholder="Search projects by title..."
            value={filters.keyword}
            onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
          />
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <select 
            className="input min-w-[140px]"
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="">All Status</option>
            <option value="idea">Idea</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
          <input
            type="text"
            className="input min-w-[140px]"
            placeholder="Filter by tag..."
            value={filters.tag}
            onChange={(e) => setFilters({ ...filters, tag: e.target.value })}
          />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="card animate-pulse h-64 bg-slate-100/50"></div>
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border-2 border-dashed border-slate-200">
          <Clock size={48} className="mx-auto text-slate-300 mb-4" />
          <h3 className="text-lg font-medium text-slate-900">No projects found</h3>
          <p className="text-slate-500 mt-1">Try adjusting your filters or start a new project.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Link key={project._id} to={`/projects/${project._id}`} className="card hover:shadow-md transition-shadow group">
              <div className="flex justify-between items-start mb-4">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider ${
                  project.status === 'idea' ? 'bg-amber-50 text-amber-600' :
                  project.status === 'active' ? 'bg-blue-50 text-blue-600' :
                  'bg-emerald-50 text-emerald-600'
                }`}>
                  {project.status}
                </span>
                <Users size={18} className="text-slate-400 group-hover:text-primary-500 transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 transition-colors line-clamp-1">{project.title}</h3>
              <p className="text-slate-600 text-sm mb-6 line-clamp-3 min-h-[4.5rem]">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.slice(0, 3).map((tag, idx) => (
                  <span key={idx} className="flex items-center gap-1 text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">
                    <Tag size={10} />
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 text-xs font-bold">
                    {project.createdBy?.name?.charAt(0)}
                  </div>
                  <span className="text-xs font-medium text-slate-700">{project.createdBy?.name}</span>
                </div>
                <span className="text-xs text-slate-400">{new Date(project.createdAt).toLocaleDateString()}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
