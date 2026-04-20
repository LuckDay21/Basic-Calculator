import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, X, History as HistoryIcon, Copy, Check } from 'lucide-react';
import { useState } from 'react';

const HistorySidebar = ({ isOpen, onClose, history, clearHistory }) => {
  const [copiedId, setCopiedId] = useState(null);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40"
          />
          
          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-sm glass z-50 p-6 flex flex-col shadow-[-20px_0_50px_rgba(0,0,0,0.1)]"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-indigo-500/10 rounded-lg">
                  <HistoryIcon className="w-5 h-5 text-indigo-500" />
                </div>
                <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-0">History</h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 space-y-4">
              {history.length === 0 ? (
                <div className="h-40 flex flex-col items-center justify-center text-slate-400 space-y-2">
                  <HistoryIcon className="w-8 h-8 opacity-20" />
                  <p className="text-sm">No calculations yet</p>
                </div>
              ) : (
                history.map((item) => (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={item.id}
                    className="p-4 rounded-2xl bg-white/40 dark:bg-slate-800/40 border border-white/20 group relative overflow-hidden"
                  >
                    <div className="text-xs font-mono text-slate-400 dark:text-slate-500 mb-1">
                      {item.expr} =
                    </div>
                    <div className="text-lg font-bold text-slate-700 dark:text-slate-200 flex items-center justify-between">
                      <span className="truncate">{item.result}</span>
                      <button 
                        onClick={() => copyToClipboard(item.result, item.id)}
                        className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-indigo-500/10 rounded-lg transition-all text-indigo-500"
                      >
                        {copiedId === item.id ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {history.length > 0 && (
              <button
                onClick={clearHistory}
                className="mt-6 flex items-center justify-center gap-2 w-full py-3 rounded-2xl bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white transition-all font-semibold"
              >
                <Trash2 className="w-4 h-4" />
                Clear History
              </button>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default HistorySidebar;
