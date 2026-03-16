import React from 'react';
import { motion } from 'framer-motion';

export default function Loading({ text = "Processing data..." }) {
  return (
    <div className="flex flex-col items-center justify-center p-12">
      <div className="relative w-20 h-20">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border-4 border-primary-500/20 border-t-primary-500 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-2 border-4 border-accent-500/20 border-t-accent-500 rounded-full"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
        </div>
      </div>
      <p className="mt-6 text-gray-400 font-medium animate-pulse">{text}</p>
    </div>
  );
}
