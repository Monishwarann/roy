import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { predictToxicity } from '../services/api';
import { FiShield, FiAlertTriangle, FiActivity, FiArrowRight } from 'react-icons/fi';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';
import { Radar } from 'react-chartjs-2';
import Loading from '../components/Loading';
import toast, { Toaster } from 'react-hot-toast';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function ToxicityPredictor() {
  const [formData, setFormData] = useState({
    molecular_weight: 350.5,
    logp: 2.1,
    h_bond_donors: 2,
    h_bond_acceptors: 4,
    rotatable_bonds: 5,
    aromatic_rings: 1,
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: parseFloat(value) }));
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const { data } = await predictToxicity(formData);
      setResult(data);
    } catch (err) {
      toast.error('Prediction engine error');
    } finally {
      setLoading(false);
    }
  };

  const radarData = result ? {
    labels: ['Non-Toxic', 'Possibly Toxic', 'Toxic'],
    datasets: [{
      label: 'Probability %',
      data: [
        result.probability_scores.non_toxic,
        result.probability_scores.possibly_toxic,
        result.probability_scores.toxic
      ],
      backgroundColor: 'rgba(31, 163, 98, 0.2)',
      borderColor: 'rgba(31, 163, 98, 1)',
      borderWidth: 2,
      pointBackgroundColor: 'rgba(31, 163, 98, 1)',
    }]
  } : null;

  return (
    <div className="pt-24 px-4 md:px-8 max-w-7xl mx-auto pb-20">
      <Toaster position="top-right" />
      
      <header className="mb-12">
        <h1 className="text-4xl font-extrabold mb-4">ML Toxicity Predictor</h1>
        <p className="text-gray-400">Deep Learning classifier trained on Tox21 molecular descriptors. Predict compound safety based on structural features.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Form */}
        <div className="lg:col-span-5">
           <div className="glass-dark p-8 border-glow">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                 <FiActivity className="text-primary-400" /> Molecular Descriptors
              </h2>
              <form onSubmit={handlePredict} className="space-y-5">
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="text-xs text-gray-500 uppercase font-bold block mb-2">Mol. Weight</label>
                       <input type="number" step="0.1" name="molecular_weight" value={formData.molecular_weight} onChange={handleInputChange} className="input-field" />
                    </div>
                    <div>
                       <label className="text-xs text-gray-500 uppercase font-bold block mb-2">LogP (Lipoph.)</label>
                       <input type="number" step="0.1" name="logp" value={formData.logp} onChange={handleInputChange} className="input-field" />
                    </div>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="text-xs text-gray-500 uppercase font-bold block mb-2">H-Donors</label>
                       <input type="number" name="h_bond_donors" value={formData.h_bond_donors} onChange={handleInputChange} className="input-field" />
                    </div>
                    <div>
                       <label className="text-xs text-gray-500 uppercase font-bold block mb-2">H-Acceptors</label>
                       <input type="number" name="h_bond_acceptors" value={formData.h_bond_acceptors} onChange={handleInputChange} className="input-field" />
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="text-xs text-gray-500 uppercase font-bold block mb-2">Rotatable Bonds</label>
                       <input type="number" name="rotatable_bonds" value={formData.rotatable_bonds} onChange={handleInputChange} className="input-field" />
                    </div>
                    <div>
                       <label className="text-xs text-gray-500 uppercase font-bold block mb-2">Aro. Rings</label>
                       <input type="number" name="aromatic_rings" value={formData.aromatic_rings} onChange={handleInputChange} className="input-field" />
                    </div>
                 </div>

                 <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 pt-4">
                    {loading ? 'Running DNN Model...' : <>Run Prediction <FiArrowRight /></>}
                 </button>
              </form>
           </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-7">
           <AnimatePresence mode="wait">
              {loading ? (
                <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full flex items-center justify-center">
                   <Loading text="Analyzing structural risks using neural network..." />
                </motion.div>
              ) : result ? (
                <motion.div key="result" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                   <div className={`p-8 rounded-3xl border ${
                      result.toxicity_class === 'High Risk' ? 'bg-red-500/10 border-red-500/20' : 
                      result.toxicity_class === 'Low Risk' ? 'bg-primary-500/10 border-primary-500/20' : 
                      'bg-yellow-500/10 border-yellow-500/20'
                   }`}>
                      <div className="flex items-center gap-4 mb-6">
                         <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                             result.toxicity_class === 'High Risk' ? 'bg-red-500 text-white' : 
                             result.toxicity_class === 'Low Risk' ? 'bg-primary-500 text-white' : 
                             'bg-yellow-500 text-white'
                         }`}>
                            {result.toxicity_class === 'High Risk' ? <FiAlertTriangle size={32} /> : <FiShield size={32} />}
                         </div>
                         <div>
                            <div className="text-sm text-gray-400 font-bold uppercase tracking-widest">Prediction Result</div>
                            <h2 className="text-4xl font-black">{result.toxicity_class}</h2>
                         </div>
                      </div>
                      <div className="text-gray-300 leading-relaxed mb-8">
                         Our DNN model classified this compound as <span className="font-bold text-white uppercase">{result.risk_level}</span> with <span className="font-mono text-primary-400">{result.confidence}%</span> confidence.
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                         <div className="h-64">
                            <Radar data={radarData} options={{ 
                                scales: { r: { grid: { color: 'rgba(255,255,255,0.05)' }, angleLines: { color: 'rgba(255,255,255,0.05)' }, ticks: { display: false } } },
                                plugins: { legend: { display: false } }
                            }} />
                         </div>
                         <div className="space-y-4">
                            {['non_toxic', 'possibly_toxic', 'toxic'].map((key) => (
                               <div key={key}>
                                  <div className="flex justify-between text-xs mb-1 uppercase font-bold text-gray-500">
                                     <span>{key.replace('_', ' ')}</span>
                                     <span>{result.probability_scores[key]}%</span>
                                  </div>
                                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                     <motion.div 
                                       initial={{ width: 0 }} 
                                       animate={{ width: `${result.probability_scores[key]}%` }}
                                       className={`h-full ${key === 'toxic' ? 'bg-red-500' : key === 'non_toxic' ? 'bg-primary-500' : 'bg-yellow-500'}`}
                                     />
                                  </div>
                               </div>
                            ))}
                         </div>
                      </div>
                   </div>
                </motion.div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-600 border-2 border-dashed border-white/5 rounded-3xl">
                   <FiShield size={64} className="mb-4 opacity-20" />
                   <p className="text-center italic">Configure the molecular features and run analysis<br/>to generate a toxicity report.</p>
                </div>
              )}
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
