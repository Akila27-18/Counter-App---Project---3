import React, { useState } from "react";
import "./App.css"; // Tailwind + animation CSS

function CounterApp() {
  const [count, setCount] = useState(0);
  const [bounceKey, setBounceKey] = useState(0);

  // Handlers
  const increment = () => {
    setCount(prev => prev + 1);
    setBounceKey(prev => prev + 1);
  };

  const decrement = () => {
    setCount(prev => prev - 1);
    setBounceKey(prev => prev + 1);
  };

  const reset = () => {
    setCount(0);
    setBounceKey(prev => prev + 1);
  };

  // Message logic
  let message = null;
  let messageColor = "";
  if (count < 0) {
    message = "Low Count";
    messageColor = "text-red-800";
  } else if (count > 10) {
    message = "High Count";
    messageColor = "text-green-800";
  }

  // Count color
  let countColor = "text-white"; // make visible on gradient
  if (count < 0) countColor = "text-red-800";
  else if (count > 10) countColor = "text-green-500";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen animate-gradient-bg bg-gradient-to-r from-red-500 via-yellow-500 to-purple-500 bg-[length:400%_400%] transition-colors duration-500">
      <h1 className="text-4xl font-bold mb-6 text-white">Counter App</h1>

      {/* Count with bounce */}
      <div
        key={bounceKey}
        className={`text-5xl font-bold mb-4 transition-colors duration-300 ${countColor} animate-bounce`}
      >
        {count}
      </div>

      {/* Conditional message */}
      {message && (
        <p className={`mb-4 font-semibold text-xl transition-colors duration-300 ${messageColor}`}>
          {message}
        </p>
      )}

      {/* Buttons */}
      <div className="flex space-x-4">
        <button
          onClick={increment}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          +
        </button>
        <button
          onClick={decrement}
          className="px-6 py-2 bg-yellow-500 text-black rounded-lg shadow hover:bg-yellow-600 transition"
        >
          -
        </button>
        <button
          onClick={reset}
          className="px-6 py-2 bg-gray-700 text-white rounded-lg shadow hover:bg-gray-800 transition"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default CounterApp;
