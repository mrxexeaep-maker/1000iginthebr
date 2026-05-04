import React from 'react';
import { motion } from 'motion/react';

export default function SplashScreen() {
  return (
    <div className="fixed inset-0 bg-white flex flex-col items-center justify-center z-[200]">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex-1 flex items-center justify-center"
      >
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] p-4">
          <div className="w-full h-full border-[6px] border-white rounded-[1.5rem] relative flex items-center justify-center">
             <div className="w-6 h-6 border-[6px] border-white rounded-full" />
             <div className="absolute top-2 right-2 w-2 h-2 bg-white rounded-full" />
          </div>
        </div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="pb-12 flex flex-col items-center gap-2"
      >
        <span className="text-gray-400 text-sm font-medium uppercase tracking-widest">from</span>
        <div className="flex items-center gap-2">
           <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]" />
           <span className="text-xl font-bold bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] bg-clip-text text-transparent">Meta</span>
        </div>
      </motion.div>
    </div>
  );
}
