import { motion, AnimatePresence } from "framer-motion";

const Display = ({ value, equation, isPowerOn }) => {
  return (
    <div className="relative mb-6 p-6 min-h-[160px] flex flex-col justify-end items-end overflow-hidden rounded-3xl bg-slate-900/5 dark:bg-black/20 text-right">
      {/* Power Indicator */}
      <div className="absolute top-4 left-4 flex items-center gap-2">
        <div
          className={`w-2 h-2 rounded-full transition-colors duration-500 ${isPowerOn ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" : "bg-slate-400"}`}
        />
        <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
          {isPowerOn ? "Online" : "Sleep"}
        </span>
      </div>

      {!isPowerOn && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900/10 backdrop-grayscale animate-pulse">
          <span className="text-slate-400/50 font-black text-4xl tracking-tighter uppercase opacity-20">
            ...
          </span>
        </div>
      )}

      <AnimatePresence mode="wait">
        {isPowerOn && (
          <motion.div
            key="interface"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full flex flex-col items-end"
          >
            {/* Equation Sub-display */}
            <div className="h-6 text-indigo-500/70 dark:text-indigo-400/60 text-sm font-medium tracking-wide mb-1 font-mono">
              {equation}
            </div>

            {/* Main Result Display */}
            <motion.div
              className="text-5xl md:text-6xl font-bold tracking-tighter text-slate-800 dark:text-white truncate w-full"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              key={value} // Animate on value change
            >
              {value}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Display;
