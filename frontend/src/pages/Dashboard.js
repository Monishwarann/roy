import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getHistory } from '../services/api';
import { FiClock, FiActivity, FiShield, FiCpu, FiExternalLink, FiSearch, FiZap } from 'react-icons/fi';
import Loading from '../components/Loading';

export default function Dashboard() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const { data } = await getHistory();
        setHistory(data.history || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const stats = [
    { label: 'Total Analyses', val: history.length, icon: FiActivity, color: 'text-primary-400' },
    { label: 'High Risk Molecules', val: history.filter(h => h.result?.toxicity_class === 'High Risk').length, icon: FiShield, color: 'text-red-400' },
    { label: 'AI Success Rate', val: '86%', icon: FiCpu, color: 'text-accent-400' },
    { label: 'API Queries', val: '124', icon: FiSearch, color: 'text-purple-400' },
  ];

  return (
    <div className="pt-24 px-4 md:px-8 max-w-7xl mx-auto pb-20">
      <header className="mb-10">
        <h1 className="text-3xl font-bold mb-2">Researcher Dashboard</h1>
        <p className="text-gray-400 text-lg">Analyze and manage your drug discovery data.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="stat-card"
          >
            <div className={`${s.color} mb-3 flex justify-center`}>
              <s.icon size={24} />
            </div>
            <div className="text-2xl font-bold text-white mb-1">{s.val}</div>
            <div className="text-xs text-gray-500 uppercase tracking-widest">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content: Recent Activity */}
        <div className="lg:col-span-2">
          <div className="glass-dark overflow-hidden">
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <h2 className="font-bold flex items-center gap-2">
                <FiClock className="text-primary-400" /> Recent Predictions
              </h2>
            </div>
            
            <div className="p-0">
              {loading ? (
                <div className="py-20"><Loading text="Loading your history..." /></div>
              ) : history.length === 0 ? (
                <div className="p-20 text-center">
                  <div className="text-gray-600 mb-4 flex justify-center"><FiActivity size={48} /></div>
                  <p className="text-gray-500">No prediction history yet. Run an AI analysis to see results.</p>
                </div>
              ) : (
                <div className="divide-y divide-white/5">
                  {history.map((item, i) => (
                    <div key={i} className="px-6 py-4 hover:bg-white/[0.03] transition-colors flex items-center justify-between group">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          item.analysis_type === 'toxicity' ? 'bg-red-500/10 text-red-400' : 'bg-primary-500/10 text-primary-400'
                        }`}>
                          {item.analysis_type === 'toxicity' ? <FiShield /> : <FiCpu />}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white capitalize">
                            {item.analysis_type.replace('_', ' ')}
                          </div>
                          <div className="text-xs text-gray-500 flex gap-2 items-center mt-1">
                            <span>{new Date(item.timestamp).toLocaleDateString()}</span>
                            <span>•</span>
                            <span className="text-gray-400">{item.input_data?.compound_name || item.input_data?.compound_id || 'Compound'}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-xs font-bold px-3 py-1 rounded-full ${
                          item.result?.toxicity_class === 'High Risk' ? 'bg-red-500/20 text-red-300' :
                          item.result?.toxicity_class === 'Low Risk' ? 'bg-primary-500/20 text-primary-300' :
                          'bg-accent-500/20 text-accent-300'
                        }`}>
                          {item.result?.toxicity_class || item.result?.classification || 'Success'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {history.length > 0 && (
               <div className="px-6 py-4 bg-white/[0.02] text-center border-t border-white/10">
                  <a href="/history" className="text-sm text-primary-400 hover:text-primary-300 font-medium">View Full Report History</a>
               </div>
            )}
          </div>
        </div>

        {/* Sidebar: Platform Health / Stats */}
        <div className="space-y-6">
          <div className="card bg-gradient-to-br from-primary-600/20 to-transparent">
             <h3 className="font-bold mb-3 flex items-center gap-2">
                <FiZap className="text-primary-400" /> API Status
             </h3>
             <div className="space-y-3">
                {[
                  { name: 'PubChem PUG REST', status: 'Online', speed: '42ms' },
                  { name: 'UniProt REST', status: 'Online', speed: '110ms' },
                  { name: 'OpenFDA API', status: 'Online', speed: '150ms' }
                ].map((api, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">{api.name}</span>
                    <div className="flex items-center gap-2">
                       <span className="text-xs text-gray-600">{api.speed}</span>
                       <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    </div>
                  </div>
                ))}
             </div>
          </div>

          <div className="card">
             <h3 className="font-bold mb-4">Quick Links</h3>
             <div className="grid grid-cols-1 gap-2">
                <a href="/drug-search" className="btn-secondary text-sm py-2 px-3 text-left flex items-center gap-2">
                   <FiSearch size={14} /> Drug Database
                </a>
                <a href="/disease-analyzer" className="btn-secondary text-sm py-2 px-3 text-left flex items-center gap-2">
                   <FiActivity size={14} /> Protein Targets
                </a>
                <a href="/toxicity" className="btn-secondary text-sm py-2 px-3 text-left flex items-center gap-2">
                   <FiShield size={14} /> Toxicity Benchmarks
                </a>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
