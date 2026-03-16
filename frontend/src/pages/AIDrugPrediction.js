import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { predictDrug } from '../services/api';
import { FiCpu, FiTrendingUp, FiTarget, FiActivity, FiZap, FiCheckCircle } from 'react-icons/fi';
import Loading from '../components/Loading';
import toast, { Toaster } from 'react-hot-toast';

export default function AIDrugPrediction() {
  const [formData, setFormData] = useState({
    compound_id: 'CMP-2024-001',
    molecular_weight: 420.5,
    h_bond_donors: 3,
    logp: 3.2,
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: (name === 'compound_id' ? value : parseFloat(value)) }));
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const { data } = await predictDrug(formData);
      setResult(data);
    } catch (err) {
      toast.error('Prediction failed. Ensure inputs are valid.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 px-4 md:px-8 max-w-7xl mx-auto pb-20">
      <Toaster position="top-right" />
      
      <header className="mb-12">
        <h1 className="text-4xl font-extrabold mb-4">AI Drug Effectiveness</h1>
        <p className="text-gray-400">Random Forest regression model for predicting binding affinity scores and overall compound success probability.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Form */}
        <div className="lg:col-span-4">
           <div className="glass-dark p-8 border-glow">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                 <FiTarget className="text-primary-400" /> Compound Screening
              </h2>
              <form onSubmit={handlePredict} className="space-y-5">
                 <div>
                    <label className="text-xs text-gray-500 uppercase font-bold block mb-2">Compound Identifier</label>
                    <input type="text" name="compound_id" value={formData.compound_id} onChange={handleInputChange} className="input-field" placeholder="e.g. LAB-X1" />
                 </div>
                 <div>
                    <label className="text-xs text-gray-500 uppercase font-bold block mb-2">Molecular Weight (g/mol)</label>
                    <input type="number" step="0.1" name="molecular_weight" value={formData.molecular_weight} onChange={handleInputChange} className="input-field" />
                 </div>
                 <div>
                    <label className="text-xs text-gray-500 uppercase font-bold block mb-2">LogP (Hydrophobicity)</label>
                    <input type="number" step="0.1" name="logp" value={formData.logp} onChange={handleInputChange} className="input-field" />
                 </div>
                 <div>
                    <label className="text-xs text-gray-500 uppercase font-bold block mb-2">H-Bond Donors</label>
                    <input type="number" name="h_bond_donors" value={formData.h_bond_donors} onChange={handleInputChange} className="input-field" />
                 </div>

                 <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 pt-4">
                    {loading ? 'Analyzing...' : <>Start AI Screening <FiZap /></>}
                 </button>
              </form>
           </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-8">
           <AnimatePresence mode="wait">
              {loading ? (
                <div key="loading" className="h-full flex items-center justify-center">
                   <Loading text="Running Random Forest inference pipeline..." />
                </div>
              ) : result ? (
                <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="card text-center py-10 border-l-4 border-primary-500">
                         <div className="text-gray-500 uppercase text-xs font-bold mb-2">Binding Score</div>
                         <div className="text-6xl font-black text-white">{result.binding_score}</div>
                         <div className="text-sm text-primary-400 mt-2 font-medium">/ 10.0 Affinity</div>
                      </div>
                      <div className="card text-center py-10 border-l-4 border-accent-500">
                         <div className="text-gray-500 uppercase text-xs font-bold mb-2">Success Prob.</div>
                         <div className="text-6xl font-black text-white">{result.success_probability}%</div>
                         <div className={`text-sm mt-2 font-bold ${result.success_probability > 70 ? 'text-green-400' : 'text-yellow-400'}`}>
                            {result.classification}
                         </div>
                      </div>
                   </div>

                   <div className="glass-dark p-8">
                      <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                         <FiActivity className="text-primary-400" /> Lipinski Rule Evaluation
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                         {[
                           { name: 'Mol. Weight', label: '≤ 500', score: result.drug_likeness.score_breakdown.molecular_weight_score },
                           { name: 'Lipophilicity', label: 'LogP ≤ 5', score: result.drug_likeness.score_breakdown.logp_score },
                           { name: 'H-Donors', label: '≤ 5', score: result.drug_likeness.score_breakdown.hbd_score },
                         ].map((item, i) => (
                           <div key={i} className="bg-white/5 rounded-2xl p-4 border border-white/5">
                              <div className="flex justify-between items-start mb-2">
                                 <span className="text-xs text-gray-500">{item.name}</span>
                                 {item.score > 5 ? <FiCheckCircle className="text-primary-400" /> : <FiZap className="text-yellow-400" />}
                              </div>
                              <div className="text-sm font-bold text-gray-300">{item.label}</div>
                              <div className="mt-3 h-1.5 bg-dark-900 rounded-full overflow-hidden">
                                 <motion.div initial={{ width: 0 }} animate={{ width: `${item.score * 10}%` }} className="h-full bg-primary-500" />
                              </div>
                           </div>
                         ))}
                      </div>
                      
                      <div className={`mt-8 p-4 rounded-xl flex items-center gap-4 ${result.drug_likeness.lipinski_compliant ? 'bg-primary-500/10 border border-primary-500/20' : 'bg-red-500/10 border border-red-500/20'}`}>
                         <div className={`w-10 h-10 rounded-full flex items-center justify-center ${result.drug_likeness.lipinski_compliant ? 'bg-primary-500' : 'bg-red-500'}`}>
                            <FiTrendingUp className="text-white" />
                         </div>
                         <div>
                            <div className="text-sm font-bold">Lipinski Compliant: {result.drug_likeness.lipinski_compliant ? 'YES' : 'NO'}</div>
                            <div className="text-xs text-gray-500">Molecule adheres to clinical drug-likeness criteria.</div>
                         </div>
                      </div>
                   </div>
                </motion.div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-600 border-2 border-dashed border-white/5 rounded-3xl">
                   <FiCpu size={64} className="mb-4 opacity-20" />
                   <p className="text-center italic">Provide the compound features in the form<br/>to begin AI-driven effectiveness screening.</p>
                </div>
              )}
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
