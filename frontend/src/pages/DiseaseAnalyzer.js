import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getDiseaseInfo } from '../services/api';
import { FiActivity, FiSearch, FiTarget, FiCpu, FiExternalLink, FiGlobe } from 'react-icons/fi';
import Loading from '../components/Loading';
import toast, { Toaster } from 'react-hot-toast';

export default function DiseaseAnalyzer() {
  const [disease, setDisease] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!disease) return;
    setLoading(true);
    setData(null);

    try {
      const { data } = await getDiseaseInfo(disease);
      setData(data);
    } catch (err) {
      toast.error('Disease data not found in UniProt');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 px-4 md:px-8 max-w-7xl mx-auto pb-20">
      <Toaster position="top-right" />
      
      <header className="mb-12 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-4">Disease Pathway Analyzer</h1>
        <p className="text-gray-400">Map diseases to therapeutic protein targets using reviewed UniProtKB entries. Identify biological pathways for potential drug intervention.</p>
        
        <form onSubmit={handleSearch} className="mt-8 relative max-w-2xl mx-auto">
          <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            className="input-field pl-12 pr-32 py-4 shadow-xl"
            placeholder="Search disease (e.g. Alzheimer, Diabetes, Lung Cancer)..."
            value={disease}
            onChange={(e) => setDisease(e.target.value)}
          />
          <button
            type="submit"
            className="absolute right-2 top-2 bottom-2 btn-primary px-8 text-sm"
            disabled={loading}
          >
            {loading ? 'Searching...' : 'Analyze'}
          </button>
        </form>
      </header>

      {loading && <Loading text="Mining proteomic data from UniProt..." />}

      <AnimatePresence>
        {data && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            {/* Summary Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="stat-card">
                  <FiTarget className="text-primary-400 mx-auto mb-2" size={24} />
                  <div className="text-2xl font-bold">{data.protein_count}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest">Identified Targets</div>
               </div>
               <div className="stat-card">
                  <FiGlobe className="text-accent-400 mx-auto mb-2" size={24} />
                  <div className="text-2xl font-bold">UniProtKB</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest">Data Source</div>
               </div>
               <div className="stat-card">
                  <FiCpu className="text-purple-400 mx-auto mb-2" size={24} />
                  <div className="text-2xl font-bold">Reviewed</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest">Curation Level</div>
               </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               <div className="lg:col-span-2 space-y-4">
                  <h3 className="text-xl font-bold flex items-center gap-2 mb-2">
                     <FiActivity className="text-primary-400" /> Related Proteins & Gene Targets
                  </h3>
                  
                  {data.proteins?.length === 0 ? (
                    <div className="card text-center py-12 text-gray-500">No specific reviewed proteins found for this disease.</div>
                  ) : (
                    <div className="grid grid-cols-1 gap-4">
                       {data.proteins.map((p, i) => (
                         <motion.div
                           key={i}
                           initial={{ opacity: 0, x: -20 }}
                           animate={{ opacity: 1, x: 0 }}
                           transition={{ delay: i * 0.05 }}
                           className="glass p-5 hover:bg-white/[0.08] transition-all group"
                         >
                           <div className="flex justify-between items-start mb-3">
                              <div>
                                 <h4 className="font-bold text-white group-hover:text-primary-300 transition-colors">{p.protein_name}</h4>
                                 <div className="flex gap-2 items-center mt-1">
                                    <span className="badge">{p.accession}</span>
                                    <span className="text-xs text-gray-500 italic">{p.organism}</span>
                                 </div>
                              </div>
                              <a href={p.uniprot_link} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white transition-colors">
                                 <FiExternalLink />
                              </a>
                           </div>
                           
                           {p.gene_names?.length > 0 && (
                             <div className="flex flex-wrap gap-2 mt-4">
                                {p.gene_names.map((g, j) => (
                                   <span key={j} className="text-[10px] font-bold bg-dark-700 text-gray-400 px-2 py-0.5 rounded border border-white/5">
                                      GENE: {g}
                                   </span>
                                ))}
                             </div>
                           )}
                         </motion.div>
                       ))}
                    </div>
                  )}
               </div>

               <div className="space-y-6">
                  <div className="card border-l-4 border-accent-500">
                     <h3 className="font-bold mb-4">Therapeutic Insights</h3>
                     {data.drugs_reported_in_fda?.length > 0 ? (
                       <div className="space-y-3">
                          <p className="text-xs text-gray-500 mb-2">Drugs frequently cited in FDA reports for this condition:</p>
                          <div className="flex flex-wrap gap-2">
                             {data.drugs_reported_in_fda.map((drug, i) => (
                               <span key={i} className="text-xs font-semibold px-3 py-1 bg-accent-500/10 text-accent-300 rounded-full border border-accent-500/20">
                                  {drug}
                               </span>
                             ))}
                          </div>
                       </div>
                     ) : (
                       <p className="text-sm text-gray-500 italic">No historical drug reports found for this specific identifier.</p>
                     )}
                  </div>
                  
                  <div className="glass p-6">
                     <h4 className="text-sm font-bold text-gray-400 uppercase mb-4 tracking-wider">Analysis Metadata</h4>
                     <ul className="space-y-3 text-xs">
                        <li className="flex justify-between"><span className="text-gray-600">Species</span> <span className="text-gray-300">Homo sapiens</span></li>
                        <li className="flex justify-between"><span className="text-gray-600">Data Curation</span> <span className="text-gray-300">Reviewed / Swiss-Prot</span></li>
                        <li className="flex justify-between"><span className="text-gray-600">Update Frequency</span> <span className="text-gray-300">Monthly</span></li>
                     </ul>
                  </div>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
