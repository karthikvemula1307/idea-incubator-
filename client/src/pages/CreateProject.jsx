import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { Layout, Plus, Tag, X, Save, Loader2 } from 'lucide-react';

const CreateProject = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: '',
    status: 'idea',
  });
  const [tagList, setTagList] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && formData.tags) {
      e.preventDefault();
      if (!tagList.includes(formData.tags.trim())) {
        setTagList([...tagList, formData.tags.trim()]);
      }
      setFormData({ ...formData, tags: '' });
    }
  };

  const removeTag = (tagToRemove) => {
    setTagList(tagList.filter(t => t !== tagToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/projects', {
        ...formData,
        tags: tagList,
      });
      navigate('/dashboard');
    } catch (error) {
      alert('Failed to create project');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-primary-100 p-2 rounded-lg text-primary-600">
          <Plus size={24} />
        </div>
        <h1 className="text-3xl font-extrabold">Post a Project Idea</h1>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Project Title</label>
            <input
              type="text"
              className="input text-lg font-bold"
              placeholder="e.g. Sustainable Urban Farming with AI"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Problem & Solution Description</label>
            <textarea
              className="input min-h-[200px]"
              placeholder="Explain the research problem you want to solve..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Status</label>
            <select
              className="input"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            >
              <option value="idea">Initial Idea</option>
              <option value="active">Active Development</option>
              <option value="completed">Completed Study</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Topic Tags (Press Enter to add)</label>
            <div className="relative">
              <Tag className="absolute left-3 top-2.5 text-slate-400" size={18} />
              <input
                type="text"
                className="input pl-10"
                placeholder="AI, Sustainability, Bio-tech..."
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                onKeyDown={handleAddTag}
              />
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {tagList.map(tag => (
                <span key={tag} className="flex items-center gap-2 bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-xs font-semibold border border-primary-100 uppercase tracking-tight">
                  {tag}
                  <button type="button" onClick={() => removeTag(tag)} className="hover:text-primary-900 transition-colors">
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary flex items-center gap-2"
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
              Publish Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProject;
