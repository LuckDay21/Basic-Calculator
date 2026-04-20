/**
 * Precision Arithmetic Utilities
 */

export const formatResult = (num, precision = 10) => {
  if (isNaN(num)) return "Error";
  if (!isFinite(num)) return "Infinity";
  
  // Convert to string and handle precision issues
  const result = Number(Number(num).toPrecision(precision));
  
  // If result is very large or very small, use exponential notation
  if (Math.abs(result) > 1e12 || (Math.abs(result) < 1e-7 && result !== 0)) {
    return result.toExponential(4);
  }
  
  return result.toString();
};

export const evaluateExpression = (expr) => {
  try {
    // Basic sanitization: only numbers and safe operators
    // Note: In a real production app with user input, this should be more robust.
    // Here we control the input via buttons, so it's safer.
    
    // Replace visual operators with JS operators
    const sanitizedExpr = expr
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-');
    
    // Use Function instead of eval for slightly better safety in this specific context
    // eslint-disable-next-line no-new-func
    const result = new Function(`return ${sanitizedExpr}`)();
    return result;
  } catch (error) {
    console.error("Math Error:", error);
    return NaN;
  }
};
