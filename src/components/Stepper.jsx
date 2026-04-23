import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const STEPS = [
  { num: 1, label: 'Configurar' },
  { num: 2, label: 'Seleccionar' },
  { num: 3, label: 'Generar' },
  { num: 4, label: 'Resultado' },
];

const Stepper = ({ current = 1 }) => {
  return (
    <div className="flex items-center justify-center mb-12 gap-1 md:gap-3">
      {STEPS.map((step, i) => {
        const isActive = current === step.num;
        const isDone = current > step.num;
        return (
          <React.Fragment key={step.num}>
            <div className="flex flex-col items-center gap-2">
              <motion.div
                initial={false}
                animate={{
                  scale: isActive ? 1.1 : 1,
                  boxShadow: isActive
                    ? '0 0 30px rgba(192, 38, 211, 0.6)'
                    : '0 0 0 rgba(192, 38, 211, 0)',
                }}
                transition={{ duration: 0.4 }}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors ${
                  isDone
                    ? 'bg-zenix-purple border-zenix-purple text-white'
                    : isActive
                    ? 'bg-zenix-purple/20 border-zenix-purple text-zenix-purple'
                    : 'bg-white/5 border-white/10 text-white/30'
                }`}
              >
                {isDone ? <Check className="w-4 h-4" /> : step.num}
              </motion.div>
              <span
                className={`text-[9px] font-bold uppercase tracking-widest hidden md:block ${
                  isActive ? 'text-zenix-purple' : isDone ? 'text-white/60' : 'text-white/30'
                }`}
              >
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className="flex-1 max-w-[80px] h-px bg-white/10 relative overflow-hidden">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: current > step.num ? '100%' : '0%' }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="absolute inset-0 bg-gradient-to-r from-zenix-purple to-zenix-blue"
                />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default Stepper;
