import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { 
  Users, MessageSquare, CheckSquare, Plus, Clock, 
  ChevronRight, Send, AlertCircle, Loader2 
} from 'lucide-react';

const ProjectDetails = () => {
  const { id } = useParams();
  const { userInfo } = useAuth();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [updates, setUpdates] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [taskForm, setTaskForm] = useState({ title: '', description: '', assignedTo: '', deadline: '' });

  useEffect(() => {
    fetchProjectDetails();
  }, [id]);

  const fetchProjectDetails = async () => {
    try {
      const { data } = await api.get(`/projects/${id}`);
      setProject(data);
      
      if (userInfo) {
        const [tasksRes, updatesRes] = await Promise.all([
          api.get(`/tasks/project/${id}`),
          api.get(`/updates/project/${id}`)
        ]);
        setTasks(tasksRes.data);
        setUpdates(updatesRes.data);

        if (data.createdBy._id === userInfo._id || userInfo.role === 'admin') {
          const requestsRes = await api.get(`/collaboration/project/${id}`);
          setRequests(requestsRes.data);
        }
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching project details', error);
      setLoading(false);
    }
  };

  const handleJoinRequest = async () => {
    try {
      await api.post('/collaboration/request', { projectId: id, message: 'I would like to join this project!' });
      alert('Request sent successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to send request');
    }
  };

  const handleRequestStatus = async (requestId, status) => {
    try {
      await api.put(`/collaboration/request/${requestId}`, { status });
      fetchProjectDetails();
    } catch (err) {
      alert('Failed to update request');
    }
  };

  const postUpdate = async (e) => {
    e.preventDefault();
    try {
      const type = userInfo.role === 'mentor' ? 'feedback' : 'progress';
      await api.post('/updates', { projectId: id, message, type });
      setMessage('');
      fetchProjectDetails();
    } catch (err) {
      alert('Failed to post update');
    }
  };

  const handleTaskSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/tasks', { ...taskForm, projectId: id });
      setTaskForm({ title: '', description: '', assignedTo: '', deadline: '' });
      setShowTaskForm(false);
      fetchProjectDetails();
    } catch (err) {
      alert('Failed to create task');
    }
  };

  const updateTaskStatus = async (taskId, status) => {
    try {
      await api.put(`/tasks/${taskId}`, { status });
      fetchProjectDetails();
    } catch (err) {
      alert('Failed to update task');
    }
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary-500" size={48} /></div>;
  if (!project) return <div className="text-center py-20">Project not found</div>;

  const isOwner = userInfo && project.createdBy._id === userInfo._id;
  const isMember = userInfo && project.teamMembers.some(m => m._id === userInfo._id);
  const isMentor = userInfo && project.mentorIds.some(m => m._id === userInfo._id);
  const isAuthorizedToManageTasks = isOwner || isMentor || userInfo?.role === 'admin';

  return (
    <div className="space-y-8 pb-20">
      {/* Header */}
      <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Users size={200} />
        </div>
        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
              project.status === 'idea' ? 'bg-amber-100 text-amber-700' :
              project.status === 'active' ? 'bg-blue-100 text-blue-700' :
              'bg-emerald-100 text-emerald-700'
            }`}>
              {project.status.toUpperCase()}
            </span>
            {project.tags.map(tag => (
              <span key={tag} className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-lg">#{tag}</span>
            ))}
          </div>
          <h1 className="text-5xl font-black text-slate-900 mb-6 max-w-3xl leading-tight">{project.title}</h1>
          <div className="flex flex-wrap items-center gap-8 text-slate-600">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-primary-600 text-white flex items-center justify-center text-xl font-black shadow-lg shadow-primary-500/30">
                {project.createdBy.name.charAt(0)}
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Lead Researcher</p>
                <p className="text-base font-bold text-slate-900">{project.createdBy.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-slate-50 text-slate-400">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Publication Date</p>
                <p className="text-base font-bold text-slate-900">{new Date(project.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          {!isMember && !isOwner && userInfo && (
            <button onClick={handleJoinRequest} className="btn btn-primary px-8 py-3 flex items-center gap-2 shadow-xl shadow-primary-500/20">
              <Send size={18} />
              Apply for Collaboration
            </button>
          )}
          {isOwner && (
            <button onClick={() => navigate(`/projects/${id}/edit`)} className="btn btn-secondary px-8 py-3 font-bold">
              Manage Settings
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 bg-white border border-slate-100 rounded-2xl w-fit">
        {['overview', 'tasks', 'updates', 'requests'].map((tab) => (
          (tab !== 'requests' || isOwner) && (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                activeTab === tab ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {tab}
            </button>
          )
        ))}
      </div>

      {/* Tab Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
              <section className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm">
                <h2 className="text-2xl font-black mb-6 flex items-center gap-3">
                  <div className="w-2 h-8 bg-primary-500 rounded-full"></div>
                  The Vision
                </h2>
                <div className="text-slate-600 text-lg leading-relaxed space-y-6">
                  {project.description.split('\n').map((p, i) => <p key={i}>{p}</p>)}
                </div>
              </section>

              <section className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm">
                <h2 className="text-2xl font-black mb-6 flex items-center gap-3">
                  <div className="w-2 h-8 bg-emerald-500 rounded-full"></div>
                  Project Team
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.teamMembers.map(member => (
                    <div key={member._id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 transition-all hover:scale-[1.02]">
                      <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary-600 font-black">
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black text-slate-800">{member.name}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Team Member</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'tasks' && (
            <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <h2 className="text-2xl font-black flex items-center gap-3">
                  <CheckSquare size={24} className="text-primary-600" />
                  Roadmap & Tasks
                </h2>
                {isAuthorizedToManageTasks && (
                  <button 
                    onClick={() => setShowTaskForm(!showTaskForm)}
                    className="btn btn-secondary flex items-center gap-2 text-xs font-black uppercase tracking-widest"
                  >
                    {showTaskForm ? 'Cancel' : <><Plus size={16} /> New Task</>}
                  </button>
                )}
              </div>

              {showTaskForm && (
                <form onSubmit={handleTaskSubmit} className="card border-primary-200 bg-primary-50/10 p-8 space-y-4 animate-in fade-in zoom-in duration-300">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      className="input"
                      placeholder="Task Title"
                      value={taskForm.title}
                      onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                      required
                    />
                    <select
                      className="input"
                      value={taskForm.assignedTo}
                      onChange={(e) => setTaskForm({ ...taskForm, assignedTo: e.target.value })}
                    >
                      <option value="">Assign to member</option>
                      {project.teamMembers.map(m => (
                        <option key={m._id} value={m._id}>{m.name}</option>
                      ))}
                    </select>
                  </div>
                  <textarea
                    className="input min-h-[80px]"
                    placeholder="Brief description..."
                    value={taskForm.description}
                    onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
                  />
                  <div className="flex justify-between items-center">
                    <input
                      type="date"
                      className="input w-fit"
                      value={taskForm.deadline}
                      onChange={(e) => setTaskForm({ ...taskForm, deadline: e.target.value })}
                    />
                    <button type="submit" className="btn btn-primary px-8">Save Task</button>
                  </div>
                </form>
              )}

              <div className="space-y-4">
                {tasks.length === 0 ? (
                  <div className="card text-center py-20 bg-slate-50/50 border-dashed border-2">
                    <CheckSquare size={48} className="mx-auto text-slate-200 mb-4" />
                    <p className="text-slate-400 font-bold">No tasks assigned yet.</p>
                  </div>
                ) : (
                  tasks.map(task => (
                    <div key={task._id} className="card flex justify-between items-center group hover:border-primary-100 transition-all">
                      <div className="flex items-center gap-6">
                        <select 
                          className={`w-4 h-4 rounded-full appearance-none cursor-pointer border-4 ${
                            task.status === 'done' ? 'bg-emerald-500 border-emerald-100' :
                            task.status === 'in-progress' ? 'bg-blue-500 border-blue-100' : 'bg-slate-200 border-slate-50'
                          }`}
                          value={task.status}
                          onChange={(e) => updateTaskStatus(task._id, e.target.value)}
                        >
                          <option value="todo">Todo</option>
                          <option value="in-progress">In Progress</option>
                          <option value="done">Done</option>
                        </select>
                        <div>
                          <h4 className="font-black text-slate-800 text-lg">{task.title}</h4>
                          <div className="flex items-center gap-4 text-xs font-bold text-slate-400 mt-1 uppercase tracking-tighter">
                            <span className="flex items-center gap-1"><Users size={12} /> {task.assignedTo?.name || 'Unassigned'}</span>
                            {task.deadline && <span className="flex items-center gap-1 font-black text-amber-600"><Clock size={12} /> Due {new Date(task.deadline).toLocaleDateString()}</span>}
                          </div>
                        </div>
                      </div>
                      <div className={`text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-widest ${
                        task.status === 'done' ? 'bg-emerald-50 text-emerald-600' :
                        task.status === 'in-progress' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {task.status}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
          {activeTab === 'updates' && (
            <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
              {(isMember || isMentor || userInfo?.role === 'admin') && (
                <div className="card border-primary-200 bg-primary-50/10 p-8">
                  <h3 className="text-lg font-black mb-4 flex items-center gap-2">
                    <MessageSquare size={20} className="text-primary-600" />
                    Share {userInfo.role === 'mentor' ? 'Feedback' : 'Progress'}
                  </h3>
                  <form onSubmit={postUpdate} className="space-y-4">
                    <textarea
                      className="input min-h-[120px]"
                      placeholder="What's the latest update? Or provide feedback as a mentor..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    ></textarea>
                    <div className="flex justify-end">
                      <button type="submit" className="btn btn-primary px-10">Post Activity</button>
                    </div>
                  </form>
                </div>
              )}
              <div className="space-y-6">
                {updates.length === 0 ? (
                  <div className="card text-center py-20 text-slate-400 font-bold bg-slate-50/50 border-dashed border-2">
                    No activity updates yet.
                  </div>
                ) : (
                  updates.map(update => (
                    <div key={update._id} className={`p-8 rounded-3xl relative transition-all hover:shadow-md ${
                      update.type === 'feedback' ? 'bg-amber-50 border border-amber-100' : 'bg-white border border-slate-100 shadow-sm'
                    }`}>
                      <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-black shadow-sm ${
                            update.type === 'feedback' ? 'bg-amber-100 text-amber-700' : 'bg-primary-100 text-primary-700'
                          }`}>
                            {update.userId.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-black text-slate-800">{update.userId.name}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                              {update.userId.role} • {new Date(update.createdAt).toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <span className={`text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-tighter ${
                          update.type === 'feedback' ? 'bg-amber-200 text-amber-900 border border-amber-300/30' : 'bg-blue-100 text-blue-900 border border-blue-300/30'
                        }`}>
                          {update.type}
                        </span>
                      </div>
                      <p className="text-slate-700 text-lg leading-relaxed whitespace-pre-wrap">{update.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'requests' && isOwner && (
            <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-2xl font-black px-4 mb-4 flex items-center gap-3">
                <Users size={24} className="text-primary-600" />
                Collaboration Applications
              </h2>
              {requests.length === 0 ? (
                <div className="card text-center py-20 text-slate-400 font-bold bg-slate-50/50 border-dashed border-2">
                  No pending applications.
                </div>
              ) : (
                requests.map(req => (
                  <div key={req._id} className="card p-8 hover:border-primary-100 transition-all">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center font-black text-slate-700 text-xl shadow-inner">
                          {req.userId.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-lg font-black text-slate-900">{req.userId.name}</p>
                          <p className="text-xs font-bold text-slate-400 tracking-wide">{req.userId.email}</p>
                        </div>
                      </div>
                      <span className={`text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-widest ${
                        req.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                        req.status === 'approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {req.status}
                      </span>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-2xl mb-8 relative">
                      <div className="absolute -top-3 left-6 px-3 bg-white text-[10px] font-black text-slate-400 border border-slate-100 rounded-full">COVER LETTER</div>
                      <p className="text-slate-600 italic text-lg line-clamp-4">"{req.message}"</p>
                    </div>
                    {req.status === 'pending' && (
                      <div className="flex gap-4">
                        <button 
                          onClick={() => handleRequestStatus(req._id, 'approved')}
                          className="btn btn-primary flex-grow font-black text-xs uppercase tracking-widest py-3"
                        >Accept Talent</button>
                        <button 
                          onClick={() => handleRequestStatus(req._id, 'rejected')}
                          className="btn btn-secondary flex-grow font-black text-xs uppercase tracking-widest py-3"
                        >Decline</button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <section className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Users size={18} className="text-primary-500" />
              Mentors
            </h3>
            <div className="space-y-4">
              {project.mentorIds.length === 0 ? (
                <p className="text-xs text-slate-400 italic">No mentors assigned yet.</p>
              ) : (
                project.mentorIds.map(mentor => (
                  <div key={mentor._id} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-xs">
                      {mentor.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-xs font-bold">{mentor.name}</p>
                      <p className="text-[10px] text-slate-500">Subject Matter Expert</p>
                    </div>
                  </div>
                ))
              )}
              {userInfo?.role === 'mentor' && !isMentor && (
                <button className="w-full btn btn-secondary text-xs mt-2">Volunteer to Mentor</button>
              )}
            </div>
          </section>

          <section className="bg-gradient-to-br from-primary-600 to-primary-700 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="font-bold mb-2">Need Help?</h3>
              <p className="text-primary-100 text-sm mb-4 leading-relaxed">
                Want to invite more researchers or mentors to this project? Use the share tool to grow your team.
              </p>
              <button className="w-full bg-white text-primary-600 font-bold py-2 rounded-lg text-xs hover:bg-primary-50 transition-colors">
                Generate Invite Link
              </button>
            </div>
            <MessageSquare size={80} className="absolute -bottom-4 -right-4 text-primary-500 opacity-20 transform -rotate-12" />
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
