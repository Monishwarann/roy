import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import DrugSearch from './pages/DrugSearch';
import DiseaseAnalyzer from './pages/DiseaseAnalyzer';
import ToxicityPredictor from './pages/ToxicityPredictor';
import AIDrugPrediction from './pages/AIDrugPrediction';
import History from './pages/History';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            
            <Route path="/drug-search" element={<DrugSearch />} />
            <Route path="/disease-analyzer" element={<DiseaseAnalyzer />} />
            <Route path="/toxicity" element={<ToxicityPredictor />} />
            <Route path="/drug-prediction" element={<AIDrugPrediction />} />

            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/history" 
              element={
                <ProtectedRoute>
                  <History />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </main>
        
        <footer className="py-12 px-4 border-t border-white/10 bg-dark-900">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
               <div className="w-8 h-8 rounded-lg bg-primary-500 flex items-center justify-center text-white">
                  <span className="font-bold">D</span>
               </div>
               <span className="font-bold text-white tracking-widest uppercase text-xs">Drug Discovery AI</span>
            </div>
            <div className="flex gap-8 text-sm text-gray-500">
               <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
               <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
               <a href="#" className="hover:text-white transition-colors">Documentation</a>
            </div>
            <div className="text-gray-600 text-xs font-mono">
               © 2024 AI Bioinformatics Platform. Open Source.
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
