import React, { useState } from "react";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");
  const [operator, setOperator] = useState("+");

  const calculate = () => {
    const a = Number(num1);
    const b = Number(num2);

    if (num1 === "" || num2 === "") {
      setResult("Please enter both numbers");
      return;
    }

    let answer;

    switch (operator) {
      case "+":
        answer = a + b;
        break;

      case "-":
        answer = a - b;
        break;

      case "*":
        answer = a * b;
        break;

      case "/":
        if (b === 0) {
          setResult("Cannot divide by zero");
          return;
        }
        answer = a / b;
        break;

      default:
        answer = 0;
    }

    setResult(answer);
  };

  const clearCalculator = () => {
    setNum1("");
    setNum2("");
    setResult("");
    setOperator("+");
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6 py-10">

      <div className="w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-8">

          <div className="inline-block px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-400 text-sm font-semibold">
            🧮 React Practical 8
          </div>

          <h1 className="text-5xl font-extrabold text-white mt-5">
            Basic{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Calculator
            </span>
          </h1>

          <p className="text-slate-400 mt-3">
            Arithmetic Operations using React State
          </p>

        </div>


        {/* Calculator Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">

          {/* First Number */}
          <label className="block text-sm font-semibold text-slate-300 mb-2">
            First Number
          </label>

          <input
            type="number"
            placeholder="Enter first number"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
            className="w-full mb-5 rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white placeholder-slate-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
          />


          {/* Operator */}
          <label className="block text-sm font-semibold text-slate-300 mb-2">
            Operation
          </label>

          <select
            value={operator}
            onChange={(e) => setOperator(e.target.value)}
            className="w-full mb-5 rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white outline-none focus:border-purple-500 transition"
          >
            <option value="+">Addition (+)</option>
            <option value="-">Subtraction (−)</option>
            <option value="*">Multiplication (×)</option>
            <option value="/">Division (÷)</option>
          </select>


          {/* Second Number */}
          <label className="block text-sm font-semibold text-slate-300 mb-2">
            Second Number
          </label>

          <input
            type="number"
            placeholder="Enter second number"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
            className="w-full mb-6 rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white placeholder-slate-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
          />


          {/* Buttons */}
          <div className="flex gap-3">

            <button
              onClick={calculate}
              className="flex-1 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-5 py-3 font-bold text-white hover:from-blue-600 hover:to-purple-700 transition-all duration-300 hover:-translate-y-1"
            >
              Calculate
            </button>

            <button
              onClick={clearCalculator}
              className="flex-1 rounded-xl bg-slate-800 border border-slate-700 px-5 py-3 font-bold text-slate-300 hover:bg-slate-700 hover:text-white transition-all duration-300"
            >
              Clear
            </button>

          </div>


          {/* Result */}
          {result !== "" && (
            <div className="mt-7 rounded-2xl bg-blue-500/10 border border-blue-500/20 p-5 text-center">

              <p className="text-sm text-slate-400">
                Result
              </p>

              <p className="mt-2 text-4xl font-extrabold text-blue-400">
                {result}
              </p>

            </div>
          )}

        </div>


        <p className="text-center text-slate-600 text-sm mt-7">
          ⚛️ React • useState • Events • switch • Tailwind CSS
        </p>

      </div>

    </div>
  );
}

export default Calculator;