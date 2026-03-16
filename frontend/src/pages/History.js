import React, { useState, useEffect } from 'react';
import { getHistory } from '../services/api';
import { FiClock, FiSearch, FiShield, FiCpu, FiChevronRight, FiFilter, FiDownload } from 'react-icons/fi';
import Loading from '../components/Loading';

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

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

  const filteredHistory = history.filter(item => 
    filter === 'all' ? true : item.analysis_type === filter
  );

  return (
    <div className="pt-24 px-4 md:px-8 max-w-5xl mx-auto pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-bold mb-2">Analysis History</h1>
          <p className="text-gray-400">A complete log of all your AI screening and search results.</p>
        </div>
        <div className="flex gap-3">
           <div className="relative">
              <FiFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <select 
                className="input-field pl-9 pr-6 py-2.5 text-sm bg-dark-800"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                 <option value="all">All Types</option>
                 <option value="toxicity">Toxicity Reports</option>
                 <option value="drug_effectiveness">AI Predictions</option>
              </select>
           </div>
           <button className="btn-secondary py-2.5 px-4 flex items-center gap-2 text-sm">
              <FiDownload /> Export CSV
           </button>
        </div>
      </header>

      {loading ? (
        <Loading text="Retrieving your research vault..." />
      ) : filteredHistory.length === 0 ? (
        <div className="card text-center py-32">
           <FiClock size={48} className="mx-auto mb-4 text-gray-700" />
           <p className="text-gray-500 italic">No history found for the selected filter.</p>
        </div>
      ) : (
        <div className="space-y-4">
           {filteredHistory.map((item, i) => (
             <div key={i} className="glass-dark hover:border-primary-500/30 transition-all cursor-pointer group">
                <div className="p-5 flex items-center justify-between">
                   <div className="flex items-center gap-5">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-lg ${
                        item.analysis_type === 'toxicity' ? 'bg-red-500/10 text-red-400' : 'bg-primary-500/10 text-primary-400'
                      }`}>
                         {item.analysis_type === 'toxicity' ? <FiShield /> : <FiCpu />}
                      </div>
                      <div>
                         <div className="text-sm text-gray-400 font-mono mb-0.5">
                            {new Date(item.timestamp).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}
                         </div>
                         <h3 className="font-bold text-lg text-white group-hover:text-primary-300 transition-colors">
                            {item.analysis_type === 'toxicity' ? 'Molecular Toxicity Scan' : 'AI Drug Effectiveness'}
                         </h3>
                         <div className="flex gap-3 items-center mt-1 text-xs text-gray-500">
                            <span className="flex items-center gap-1"><FiSearch size={10} /> Compound: {item.input_data?.compound_name || item.input_data?.compound_id}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1 uppercase tracking-wider">{item.result?.toxicity_class || item.result?.classification}</span>
                         </div>
                      </div>
                   </div>
                   <div className="flex items-center gap-4">
                      <div className="text-right hidden sm:block">
                         <div className="text-sm font-bold text-white mb-0.5">
                            {item.result?.confidence || item.result?.success_probability || '100'}%
                         </div>
                         <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Confidence</div>
                      </div>
                      <FiChevronRight className="text-gray-600 group-hover:text-white transition-colors" />
                   </div>
                </div>
             </div>
           ))}
        </div>
      )}
    </div>
  );
}
