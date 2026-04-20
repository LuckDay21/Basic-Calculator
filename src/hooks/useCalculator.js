import { useState, useEffect, useCallback } from 'react';
import { formatResult, evaluateExpression } from '../utils/mathUtils';

const HISTORY_KEY = 'calculator_history';
const MAX_HISTORY = 10;

export const useCalculator = () => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [history, setHistory] = useState([]);
  const [isPowerOn, setIsPowerOn] = useState(true);
  const [isNewInput, setIsNewInput] = useState(true);

  // Initialize history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem(HISTORY_KEY);
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to load history");
      }
    }
  }, []);

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }, [history]);

  const togglePower = () => {
    setIsPowerOn(!isPowerOn);
    if (isPowerOn) {
      setDisplay('0');
      setEquation('');
    }
  };

  const clearAll = () => {
    if (!isPowerOn) return;
    setDisplay('0');
    setEquation('');
    setIsNewInput(true);
  };

  const deleteLast = () => {
    if (!isPowerOn || isNewInput) return;
    if (display.length === 1) {
      setDisplay('0');
      setIsNewInput(true);
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  const appendNumber = (num) => {
    if (!isPowerOn) return;
    if (isNewInput) {
      setDisplay(num);
      setIsNewInput(false);
    } else {
      // Prevent multiple decimals
      if (num === '.' && display.includes('.')) return;
      // Prevent leading zeros issues
      if (display === '0' && num !== '.') {
        setDisplay(num);
      } else {
        setDisplay(display + num);
      }
    }
  };

  const handleOperator = (op) => {
    if (!isPowerOn) return;
    
    // If we have a result and want to continue
    if (isNewInput && equation === '') {
      setEquation(`${display} ${op} `);
      setIsNewInput(false);
      return;
    }

    if (equation && !isNewInput) {
      // Execute intermediate calculation
      const fullExpr = equation + display;
      const result = evaluateExpression(fullExpr);
      const formatted = formatResult(result);
      setEquation(`${formatted} ${op} `);
      setDisplay(formatted);
      setIsNewInput(true);
    } else {
      setEquation(`${display} ${op} `);
      setIsNewInput(true);
    }
  };

  const calculate = () => {
    if (!isPowerOn || equation === '' || isNewInput) return;

    const fullExpr = equation + display;
    const result = evaluateExpression(fullExpr);
    const formatted = formatResult(result);

    // Add to history
    const historyItem = {
      expr: fullExpr,
      result: formatted,
      id: Date.now()
    };
    
    setHistory(prev => [historyItem, ...prev].slice(0, MAX_HISTORY));
    
    setDisplay(formatted);
    setEquation('');
    setIsNewInput(true);
  };

  const percent = () => {
    if (!isPowerOn) return;
    const val = parseFloat(display) / 100;
    setDisplay(formatResult(val));
    setIsNewInput(true);
  };

  const squareRoot = () => {
    if (!isPowerOn) return;
    const val = Math.sqrt(parseFloat(display));
    setDisplay(formatResult(val));
    setIsNewInput(true);
  };

  const square = () => {
    if (!isPowerOn) return;
    const val = Math.pow(parseFloat(display), 2);
    setDisplay(formatResult(val));
    setIsNewInput(true);
  };

  const handleKeyboard = useCallback((e) => {
    if (!isPowerOn) return;
    
    const key = e.key;
    if (/[0-9]/.test(key)) appendNumber(key);
    if (key === '.') appendNumber('.');
    if (key === '+') handleOperator('+');
    if (key === '-') handleOperator('−');
    if (key === '*') handleOperator('×');
    if (key === '/') handleOperator('÷');
    if (key === 'Enter' || key === '=') calculate();
    if (key === 'Backspace') deleteLast();
    if (key === 'Escape') clearAll();
  }, [isPowerOn, display, equation, isNewInput]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyboard);
    return () => window.removeEventListener('keydown', handleKeyboard);
  }, [handleKeyboard]);

  return {
    display,
    equation,
    history,
    isPowerOn,
    togglePower,
    clearAll,
    deleteLast,
    appendNumber,
    handleOperator,
    calculate,
    percent,
    squareRoot,
    square,
    clearHistory: () => setHistory([])
  };
};
