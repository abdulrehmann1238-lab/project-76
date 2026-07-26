import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useAppState();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="pointer-events-auto flex items-start p-4 rounded-2xl glass-sand-elevated shadow-floating border border-[#E1DCD0]"
          >
            <div className="mr-3 mt-0.5">
              {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-sage-500" />}
              {toast.type === 'info' && <Info className="w-5 h-5 text-sky-500" />}
              {toast.type === 'warning' && <AlertTriangle className="w-5 h-5 text-coral-500" />}
            </div>
            <div className="flex-1 pr-2">
              <h5 className="text-xs font-semibold text-[#1C1A17]">{toast.title}</h5>
              <p className="text-xs font-light text-[#686052] mt-0.5">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-[#A39C8C] hover:text-[#1C1A17] transition-colors p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
