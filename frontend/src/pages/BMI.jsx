import React, { useState } from 'react';

const BMI = () => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [message, setMessage] = useState('');

  const calculateBmi = (e) => {
    e.preventDefault();
    if (height && weight) {
      const heightInMeters = height / 100;
      const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
      setBmi(bmiValue);

      if (bmiValue < 18.5) {
        setMessage('Underweight');
      } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
        setMessage('Normal weight');
      } else if (bmiValue >= 25 && bmiValue < 29.9) {
        setMessage('Overweight');
      } else {
        setMessage('Obese');
      }
    }
  };

  const getBmiColor = () => {
    if (!bmi) return 'text-gray-500';
    if (message === 'Normal weight') return 'text-green-500';
    if (message === 'Underweight') return 'text-blue-500';
    if (message === 'Overweight') return 'text-orange-500';
    return 'text-red-500';
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">BMI Calculator</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Calculate your Body Mass Index quickly.</p>
      </div>

      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-8 border border-gray-100 dark:border-gray-700">
        <form onSubmit={calculateBmi} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Height (cm)</label>
              <input
                type="number"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all shadow-sm"
                placeholder="e.g. 175"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Weight (kg)</label>
              <input
                type="number"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all shadow-sm"
                placeholder="e.g. 70"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-3 px-4 border border-transparent rounded-xl shadow-sm text-lg font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
          >
            Calculate BMI
          </button>
        </form>

        {bmi && (
          <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-700 text-center animate-fade-in-up">
            <h3 className="text-lg font-medium text-gray-500 dark:text-gray-400">Your Result</h3>
            <div className="mt-4 flex flex-col items-center justify-center space-y-2">
              <span className={`text-6xl font-black ${getBmiColor()}`}>{bmi}</span>
              <span className={`text-xl font-bold uppercase tracking-wider ${getBmiColor()}`}>
                {message}
              </span>
            </div>
            <div className="mt-6 text-sm text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900 p-4 rounded-lg inline-block text-left">
               <p><span className="font-semibold w-24 inline-block text-blue-500">{"< 18.5"}</span> Underweight</p>
               <p><span className="font-semibold w-24 inline-block text-green-500">18.5 - 24.9</span> Normal weight</p>
               <p><span className="font-semibold w-24 inline-block text-orange-500">25.0 - 29.9</span> Overweight</p>
               <p><span className="font-semibold w-24 inline-block text-red-500">{">= 30.0"}</span> Obese</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BMI;
