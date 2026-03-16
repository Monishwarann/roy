import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getDrugInfo } from '../services/api';
import { FiSearch, FiInfo, FiExternalLink, FiShare2, FiDownload, FiZap } from 'react-icons/fi';
import Loading from '../components/Loading';
import toast, { Toaster } from 'react-hot-toast';

export default function DrugSearch() {
  const [query, setQuery] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;
    setLoading(true);
    setData(null);

    try {
      const { data } = await getDrugInfo(query);
      setData(data);
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Compound not found');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 px-4 md:px-8 max-w-7xl mx-auto pb-20">
      <Toaster position="top-right" />
      
      <header className="mb-12 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-4">Bioinformatics Drug Search</h1>
        <p className="text-gray-400">Query the PubChem and OpenFDA databases to retrieve detailed molecular properties, chemical structures, and safety warnings.</p>
        
        <form onSubmit={handleSearch} className="mt-8 relative max-w-2xl mx-auto">
          <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            className="input-field pl-12 pr-32 py-4 shadow-xl"
            placeholder="Search drug (e.g. Aspirin, Ibuprofen, Remdesivir)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="submit"
            className="absolute right-2 top-2 bottom-2 btn-primary px-8 text-sm"
            disabled={loading}
          >
            {loading ? 'Searching...' : 'Explore'}
          </button>
        </form>
      </header>

      {loading && <Loading text="Retrieving compound data from NCBI..." />}

      <AnimatePresence>
        {data && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Structure & Basic Info */}
            <div className="lg:col-span-4 space-y-6">
              <div className="card text-center p-8">
                <div className="flex items-center justify-between mb-6">
                   <div className="badge uppercase tracking-wider">CID: {data.cid}</div>
                   <div className="flex gap-2">
                      <button className="text-gray-500 hover:text-white transition-colors"><FiShare2 size={16} /></button>
                      <button className="text-gray-500 hover:text-white transition-colors"><FiDownload size={16} /></button>
                   </div>
                </div>
                <div className="bg-white rounded-2xl p-6 mb-6 shadow-inner relative group">
                   <img
                     src={data.structure_image}
                     alt={data.name}
                     className="w-full h-auto object-contain transition-transform group-hover:scale-105"
                   />
                   <div className="absolute inset-0 bg-primary-500/5 group-hover:opacity-100 opacity-0 transition-opacity rounded-2xl pointer-events-none" />
                </div>
                <h2 className="text-3xl font-bold uppercase tracking-tight text-white mb-2">{data.name}</h2>
                <div className="text-primary-400 font-mono text-sm mb-4">{data.properties?.molecular_formula}</div>
                <div className="flex justify-center gap-2">
                   <span className="risk-low text-xs">GRAS</span>
                   <span className="bg-accent-500/20 text-accent-300 border border-accent-500/30 px-3 py-1 rounded-full text-xs font-semibold">FDA Approved</span>
                </div>
              </div>

              <div className="card">
                 <h3 className="font-bold flex items-center gap-2 mb-4">
                    <FiInfo className="text-accent-400" /> Quick Stats
                 </h3>
                 <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                       <span className="text-gray-500">Molecular Weight</span>
                       <span className="text-gray-200 font-mono">{data.properties?.molecular_weight} g/mol</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                       <span className="text-gray-500">LogP (XLogP3)</span>
                       <span className="text-gray-200 font-mono">{data.properties?.logp}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                       <span className="text-gray-500">Rotatable Bonds</span>
                       <span className="text-gray-200 font-mono">{data.properties?.rotatable_bonds}</span>
                    </div>
                 </div>
              </div>
            </div>

            {/* Detailed Properties & Safety */}
            <div className="lg:col-span-8 space-y-6">
               <div className="glass-dark overflow-hidden">
                  <div className="bg-white/5 px-6 py-4 flex items-center gap-3">
                     <FiZap className="text-yellow-400" />
                     <h3 className="font-bold">Chemical Properties</h3>
                  </div>
                  <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-6">
                        <div>
                           <div className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-2">Canonical SMILES</div>
                           <div className="bg-dark-900 border border-white/5 p-3 rounded-lg text-xs font-mono text-gray-400 break-all leading-relaxed">
                              {data.properties?.canonical_smiles}
                           </div>
                        </div>
                        <div>
                           <div className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-2">IUPAC Name</div>
                           <div className="text-sm text-gray-300 leading-relaxed font-medium">
                              {data.properties?.iupac_name}
                           </div>
                        </div>
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-center">
                           <div className="text-2xl font-bold text-white mb-1">{data.properties?.h_bond_donors}</div>
                           <div className="text-[10px] text-gray-500 uppercase">H-Bond Donors</div>
                        </div>
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-center">
                           <div className="text-2xl font-bold text-white mb-1">{data.properties?.h_bond_acceptors}</div>
                           <div className="text-[10px] text-gray-500 uppercase">H-Bond Acceptors</div>
                        </div>
                     </div>
                  </div>
               </div>

               {data.fda_info && (
                 <div className="glass-dark border-l-4 border-red-500/50">
                    <div className="px-6 py-4 border-b border-white/10">
                       <h3 className="font-bold text-red-400 flex items-center gap-2">
                          Safety & Clinical Warnings (OpenFDA)
                       </h3>
                    </div>
                    <div className="p-6 space-y-6">
                        {data.fda_info.indications?.length > 0 && (
                          <div>
                             <div className="text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Primary Indications</div>
                             <div className="space-y-2">
                                {data.fda_info.indications.map((ind, i) => (
                                   <div key={i} className="text-sm text-gray-300 flex items-start gap-2 italic">
                                      <span className="text-primary-500 font-bold">•</span> {ind}
                                   </div>
                                ))}
                             </div>
                          </div>
                        )}
                        {data.fda_info.warnings?.length > 0 && (
                           <div>
                              <div className="text-xs font-bold text-red-500/70 mb-2 uppercase tracking-wide">Black Box Warnings</div>
                              <div className="space-y-3">
                                 {data.fda_info.warnings.map((warn, i) => (
                                    <p key={i} className="text-sm text-gray-400 leading-relaxed bg-red-500/5 p-3 rounded-lg border border-red-500/10">
                                       {warn}
                                    </p>
                                 ))}
                              </div>
                           </div>
                        )}
                    </div>
                    <div className="px-6 py-3 bg-white/5 flex justify-between items-center">
                       <span className="text-xs text-gray-500 italic">Source: fda.gov</span>
                       <a href={`https://pubchem.ncbi.nlm.nih.gov/compound/${data.cid}`} target="_blank" rel="noreferrer" className="text-xs text-primary-400 font-medium flex items-center gap-1">
                          Full PubChem Profile <FiExternalLink />
                       </a>
                    </div>
                 </div>
               )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
