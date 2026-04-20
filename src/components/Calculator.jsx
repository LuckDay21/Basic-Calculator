import { useState } from "react";
import { Power, History as HistoryIcon, Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { useCalculator } from "../hooks/useCalculator";
import { BUTTONS, APP_CONFIG } from "../data/constants";
import Button from "./Button";
import Display from "./Display";
import HistorySidebar from "./HistorySidebar";

const Calculator = () => {
  const {
    display,
    equation,
    history,
    isPowerOn,
    togglePower,
    clearAll,
    appendNumber,
    handleOperator,
    calculate,
    percent,
    squareRoot,
    square,
    clearHistory,
  } = useCalculator();

  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const handleButtonClick = (btn) => {
    if (!isPowerOn && btn.value !== "POWER") return;

    switch (btn.value) {
      case "CLEAR":
        clearAll();
        break;
      case "EQUALS":
        calculate();
        break;
      case "PERCENT":
        percent();
        break;
      case "SQRT":
        squareRoot();
        break;
      case "SQUARE":
        square();
        break;
      default:
        if (btn.type === "number") appendNumber(btn.value);
        if (btn.type === "operator") handleOperator(btn.value);
    }
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-500 ${isDarkMode ? "dark bg-slate-950" : "bg-slate-50"}`}
    >
      {/* Background decoration */}
      <div className="bg-vibrant" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[400px] relative"
      >
        {/* Top Controls */}
        <div className="flex justify-between items-center mb-6 px-2">
          <div className="flex gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-white/10 dark:bg-slate-800/50 hover:bg-white/20 text-slate-500 dark:text-slate-400 glass transition-all"
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
            <button
              onClick={() => setIsHistoryOpen(true)}
              className="p-2 rounded-xl bg-white/10 dark:bg-slate-800/50 hover:bg-white/20 text-slate-500 dark:text-slate-400 glass transition-all relative"
            >
              <HistoryIcon className="w-5 h-5" />
              {history.length > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-indigo-500 rounded-full border-2 border-slate-50 dark:border-slate-950" />
              )}
            </button>
          </div>

          <button
            onClick={togglePower}
            className={`p-2 rounded-xl glass transition-all ${isPowerOn ? "text-indigo-500 bg-indigo-500/10" : "text-slate-400 bg-slate-800/50"}`}
          >
            <Power className="w-5 h-5" />
          </button>
        </div>

        {/* Main Calculator Card */}
        <div className="glass-card p-6 p-8 shadow-2xl relative">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent opacity-30" />

          <Display value={display} equation={equation} isPowerOn={isPowerOn} />

          {/* Button Grid */}
          <div className="grid grid-cols-4 gap-3">
            {BUTTONS.map((btn, idx) => (
              <Button
                key={idx}
                label={btn.label}
                type={btn.type}
                color={btn.color}
                disabled={!isPowerOn && btn.value !== "POWER"}
                onClick={() => handleButtonClick(btn)}
              />
            ))}
          </div>

          <div className="mt-8 text-center">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400/30">
              Basic Calculator Series P3
            </span>
          </div>
        </div>

        <HistorySidebar
          isOpen={isHistoryOpen}
          onClose={() => setIsHistoryOpen(false)}
          history={history}
          clearHistory={clearHistory}
        />
      </motion.div>
    </div>
  );
};

export default Calculator;
