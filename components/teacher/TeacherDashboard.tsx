import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { MOCK_WEEKLY_STATS } from '../../constants';
import { Users, TrendingUp, AlertTriangle } from 'lucide-react';

export const TeacherDashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Class Performance Dashboard</h1>
          <p className="text-slate-500">Overview of student progress and quiz results.</p>
        </div>
        <div className="mt-4 md:mt-0">
          <select className="bg-white border border-slate-300 text-slate-700 py-2 px-4 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option>Grade 5 - Math</option>
            <option>Grade 6 - Math</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-indigo-100 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-indigo-600" />
            </div>
            <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded">+5% vs last week</span>
          </div>
          <p className="text-slate-500 text-sm">Average Score</p>
          <h3 className="text-3xl font-bold text-slate-900">79.8%</h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-sm font-medium text-slate-600">Total: 28</span>
          </div>
          <p className="text-slate-500 text-sm">Participation Rate</p>
          <h3 className="text-3xl font-bold text-slate-900">92%</h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-amber-100 p-3 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
            </div>
            <span className="text-sm font-medium text-slate-600">Review needed</span>
          </div>
          <p className="text-slate-500 text-sm">Struggling Topic</p>
          <h3 className="text-xl font-bold text-slate-900 truncate">Multiplication Basics</h3>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Weekly Score Trends</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MOCK_WEEKLY_STATS}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="topic" tick={{fontSize: 12}} stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                />
                <Legend />
                <Line type="monotone" dataKey="avgScore" name="Avg Score" stroke="#6366f1" strokeWidth={3} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Participation by Topic</h3>
          <div className="h-72">
             <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_WEEKLY_STATS}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="week" tickFormatter={(val) => `Week ${val}`} stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                   contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                />
                <Bar dataKey="participationRate" name="Participation %" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Detailed Table Placeholder */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
            <h3 className="font-bold text-slate-800">Recent Quiz Activity</h3>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-slate-900 font-semibold">
                    <tr>
                        <th className="px-6 py-3">Student</th>
                        <th className="px-6 py-3">Quiz Topic</th>
                        <th className="px-6 py-3">Score</th>
                        <th className="px-6 py-3">Date</th>
                        <th className="px-6 py-3">Status</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                    <tr className="hover:bg-slate-50">
                        <td className="px-6 py-4 font-medium text-slate-900">Alice Smith</td>
                        <td className="px-6 py-4">Fractions & Decimals</td>
                        <td className="px-6 py-4 text-green-600 font-bold">90%</td>
                        <td className="px-6 py-4">Oct 24, 2023</td>
                        <td className="px-6 py-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">Completed</span></td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                        <td className="px-6 py-4 font-medium text-slate-900">Bob Jones</td>
                        <td className="px-6 py-4">Fractions & Decimals</td>
                        <td className="px-6 py-4 text-yellow-600 font-bold">60%</td>
                        <td className="px-6 py-4">Oct 24, 2023</td>
                        <td className="px-6 py-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">Completed</span></td>
                    </tr>
                     <tr className="hover:bg-slate-50">
                        <td className="px-6 py-4 font-medium text-slate-900">Charlie Day</td>
                        <td className="px-6 py-4">Fractions & Decimals</td>
                        <td className="px-6 py-4 text-slate-400">-</td>
                        <td className="px-6 py-4">-</td>
                        <td className="px-6 py-4"><span className="bg-slate-100 text-slate-700 px-2 py-1 rounded-full text-xs">Pending</span></td>
                    </tr>
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};