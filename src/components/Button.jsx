import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Button = ({ label, onClick, type, color, disabled }) => {
  const baseStyles = "btn-calc h-16 w-full shadow-sm";
  
  const typeStyles = {
    number: "bg-white/50 dark:bg-slate-800/50 hover:bg-white/80 dark:hover:bg-slate-700/80 text-slate-800 dark:text-slate-100",
    operator: "bg-indigo-50/50 dark:bg-indigo-900/30 hover:bg-indigo-100/50 dark:hover:bg-indigo-800/40 text-indigo-600 dark:text-indigo-400 font-bold",
    action: color === 'rose' 
      ? "bg-rose-500 hover:bg-rose-600 text-white shadow-rose-200 dark:shadow-rose-900/20" 
      : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200 dark:shadow-indigo-900/20",
    advanced: "bg-slate-200/50 dark:bg-slate-700/30 hover:bg-slate-300/50 dark:hover:bg-slate-600/40 text-slate-600 dark:text-slate-400",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className={twMerge(
        baseStyles,
        typeStyles[type] || typeStyles.number,
        disabled && "opacity-20 cursor-not-allowed scale-100 shadow-none"
      )}
    >
      {label}
    </motion.button>
  );
};

export default Button;
