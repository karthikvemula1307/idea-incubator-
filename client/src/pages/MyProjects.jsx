import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { Briefcase, Folder, Users, Clock, Loader2 } from 'lucide-react';

const MyProjects = () => {
  const { userInfo } = useAuth();
  const [createdProjects, setCreatedProjects] = useState([]);
  const [joinedProjects, setJoinedProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyProjects();
  }, []);

  const fetchMyProjects = async () => {
    try {
      const { data } = await api.get('/projects');
      // Filter manually for now or use specialized backend endpoint
      const created = data.filter(p => p.createdBy._id === userInfo._id);
      const joined = data.filter(p => p.teamMembers.some(m => m._id === userInfo._id) && p.createdBy._id !== userInfo._id);
      
      setCreatedProjects(created);
      setJoinedProjects(joined);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching my projects', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary-500" size={48} /></div>;

  return (
    <div className="space-y-12">
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Briefcase className="text-primary-600" size={24} />
          <h1 className="text-3xl font-bold">Projects I Own</h1>
        </div>
        
        {createdProjects.length === 0 ? (
          <div className="card text-center py-12 text-slate-500">
            <p>You haven't created any projects yet.</p>
            <Link to="/create-project" className="text-primary-600 font-bold hover:underline mt-2 inline-block">Create your first idea</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {createdProjects.map(project => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="flex items-center gap-3 mb-6">
          <Users className="text-emerald-600" size={24} />
          <h1 className="text-3xl font-bold">Collaborations</h1>
        </div>
        
        {joinedProjects.length === 0 ? (
          <div className="card text-center py-12 text-slate-500">
            <p>You haven't joined any projects yet.</p>
            <Link to="/projects" className="text-primary-600 font-bold hover:underline mt-2 inline-block">Browse and join others</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {joinedProjects.map(project => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

const ProjectCard = ({ project }) => (
  <Link to={`/projects/${project._id}`} className="card hover:shadow-md transition-shadow group">
    <div className="flex justify-between items-start mb-4">
      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
        project.status === 'idea' ? 'bg-amber-100 text-amber-700' :
        project.status === 'active' ? 'bg-blue-100 text-blue-700' :
        'bg-emerald-100 text-emerald-700'
      }`}>
        {project.status}
      </span>
      <Folder size={18} className="text-slate-300 transition-colors group-hover:text-primary-500" />
    </div>
    <h3 className="text-lg font-bold mb-2 group-hover:text-primary-600 transition-colors line-clamp-1">{project.title}</h3>
    <p className="text-slate-500 text-sm line-clamp-2 mb-4">{project.description}</p>
    <div className="pt-4 border-t border-slate-50 flex items-center justify-between text-[11px] text-slate-400">
      <div className="flex items-center gap-1">
        <Users size={12} />
        {project.teamMembers.length} Members
      </div>
      <div className="flex items-center gap-1">
        <Clock size={12} />
        {new Date(project.createdAt).toLocaleDateString()}
      </div>
    </div>
  </Link>
);

export default MyProjects;
