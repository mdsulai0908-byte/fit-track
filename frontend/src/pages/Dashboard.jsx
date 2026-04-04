import React, { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import api from '../services/api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Dashboard = () => {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWorkouts = async () => {
      try {
        const { data } = await api.get('/workouts');
        setWorkouts(data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch workouts', err);
        setLoading(false);
      }
    };
    fetchWorkouts();
  }, []);

  if (loading) return <div className="text-center py-10 dark:text-gray-300">Loading dashboard...</div>;

  const totalCalories = workouts.reduce((sum, w) => sum + w.caloriesBurned, 0);
  const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0);

  // Prepare chart data (Last 7 Days ending at the most recent workout, or today)
  const workoutDates = workouts.map(w => new Date(w.date).setHours(0,0,0,0));
  const maxDateTime = workouts.length > 0 ? Math.max(...workoutDates) : new Date().setHours(0,0,0,0);
  const maxDate = new Date(Math.max(new Date().setHours(0,0,0,0), maxDateTime));

  const last7Days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(maxDate);
    d.setDate(d.getDate() - i);
    last7Days.push(d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }));
  }

  const caloriesByDay = last7Days.map(dateStr => {
    return workouts.filter(w => {
      const wDate = new Date(w.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      return wDate === dateStr;
    }).reduce((sum, w) => sum + w.caloriesBurned, 0);
  });

  const durationByDay = last7Days.map(dateStr => {
    return workouts.filter(w => {
      const wDate = new Date(w.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      return wDate === dateStr;
    }).reduce((sum, w) => sum + w.duration, 0);
  });

  const barChartData = {
    labels: last7Days,
    datasets: [
      {
        label: 'Calories Burned',
        data: caloriesByDay,
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 1,
      },
    ],
  };

  const lineChartData = {
    labels: last7Days,
    datasets: [
      {
        label: 'Duration (mins)',
        data: durationByDay,
        fill: false,
        borderColor: 'rgb(16, 185, 129)',
        tension: 0.1,
      },
    ],
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Workouts</h3>
          <p className="mt-2 text-3xl font-semibold text-gray-900 dark:text-white">{workouts.length}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Calories Burned</h3>
          <p className="mt-2 text-3xl font-semibold text-blue-600 dark:text-blue-400">{totalCalories} kcal</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Duration</h3>
          <p className="mt-2 text-3xl font-semibold text-green-600 dark:text-green-400">{totalDuration} mins</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Calories Last 7 Days</h3>
          <Bar data={barChartData} options={{ responsive: true, plugins: { legend: { position: 'top' } } }} />
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Duration Last 7 Days</h3>
            <Line data={lineChartData} options={{ responsive: true, plugins: { legend: { position: 'top' } } }} />
        </div>
      </div>
      
      {/* Recent Workouts */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Recent Workouts</h3>
        </div>
        <div className="divide-y divide-gray-100 dark:divide-gray-700">
          {workouts.slice(0, 5).map(workout => (
            <div key={workout._id} className="px-6 py-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">{workout.workoutName}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{new Date(workout.date).toLocaleDateString()}</p>
              </div>
              <div className="text-right">
                <p className="font-medium text-blue-600 dark:text-blue-400">{workout.caloriesBurned} kcal</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{workout.duration} mins</p>
              </div>
            </div>
          ))}
          {workouts.length === 0 && (
            <div className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
              No workouts recorded yet. Head over to the Workouts page to add one!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
