import React, { useState, useEffect } from 'react';
import api from '../api';
import { 
  Users, Briefcase, MessageSquare, BarChart2, 
  Settings, Shield, Loader2, TrendingUp 
} from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/analytics/stats');
      setStats(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching admin stats', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary-500" size={48} /></div>;

  return (
    <div className="space-y-8 pb-20">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-slate-900 text-white rounded-lg">
          <Shield size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Admin Command Center</h1>
          <p className="text-slate-500">Global platform overview and management.</p>
        </div>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          icon={<Users className="text-blue-600" />} 
          label="Total Researchers" 
          value={stats?.users || 0} 
          color="bg-blue-50"
        />
        <StatCard 
          icon={<Briefcase className="text-emerald-600" />} 
          label="Active Projects" 
          value={stats?.projects || 0} 
          color="bg-emerald-50"
        />
        <StatCard 
          icon={<MessageSquare className="text-amber-600" />} 
          label="Join Requests" 
          value={stats?.requests || 0} 
          color="bg-amber-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Project Breakdown */}
        <div className="card">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <BarChart2 size={20} className="text-slate-400" />
            Project Pipeline
          </h3>
          <div className="space-y-4">
            {stats?.statusBreakdown.map(item => (
              <div key={item._id} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="capitalize font-medium text-slate-700">{item._id}</span>
                  <span className="text-slate-400">{item.count}</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary-500 transition-all duration-1000" 
                    style={{ width: `${(item.count / (stats.projects || 1)) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* User Distribution */}
        <div className="card">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <TrendingUp size={20} className="text-slate-400" />
            Community Mix
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {stats?.roleBreakdown.map(item => (
              <div key={item._id} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">{item._id}</p>
                <p className="text-2xl font-bold text-slate-900">{item.count}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Admin Quick Actions */}
      <div className="card border-primary-100 bg-primary-50/20">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Settings size={20} className="text-primary-600" />
          Quick Management
        </h3>
        <div className="flex flex-wrap gap-4">
          <button className="btn bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm">Review New Users</button>
          <button className="btn bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm">Flagged Projects</button>
          <button className="btn bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm">System Logs</button>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, color }) => (
  <div className="card border-none shadow-sm flex items-center gap-6">
    <div className={`p-4 rounded-2xl ${color}`}>
      {React.cloneElement(icon, { size: 32 })}
    </div>
    <div>
      <p className="text-sm text-slate-500 font-medium">{label}</p>
      <p className="text-3xl font-bold text-slate-900">{value}</p>
    </div>
  </div>
);

export default AdminDashboard;
