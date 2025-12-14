import React, { useState } from 'react';
import { MOCK_TOPICS } from '../../constants';
import { Save, Plus, Trash2 } from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const [selectedGrade, setSelectedGrade] = useState<number>(5);
  // Flatten topics for editing demonstration
  const [topics, setTopics] = useState(MOCK_TOPICS[5]);

  const handleAddTopic = () => {
    const newTopic = prompt("Enter new topic name:");
    if (newTopic) {
        setTopics([...topics, newTopic]);
    }
  };

  const handleGradeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      const g = parseInt(e.target.value);
      setSelectedGrade(g);
      setTopics(MOCK_TOPICS[g] || []);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
       <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Curriculum Management</h2>
        <p className="text-slate-500 mb-6">Manage weekly topics for quiz generation.</p>

        <div className="flex items-center space-x-4 mb-6">
            <label className="font-medium text-slate-700">Select Grade:</label>
            <select 
                value={selectedGrade} 
                onChange={handleGradeChange}
                className="bg-white border border-slate-300 rounded-lg px-4 py-2"
            >
                <option value={3}>Grade 3</option>
                <option value={4}>Grade 4</option>
                <option value={5}>Grade 5</option>
                <option value={6}>Grade 6</option>
            </select>
        </div>

        <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-slate-700">Topics for Grade {selectedGrade}</h3>
                <button 
                    onClick={handleAddTopic}
                    className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-md text-sm transition-colors"
                >
                    <Plus size={16} />
                    <span>Add Topic</span>
                </button>
            </div>
            
            <ul className="divide-y divide-slate-200 bg-white rounded-md border border-slate-200">
                {topics.map((t, idx) => (
                    <li key={idx} className="px-4 py-3 flex justify-between items-center group hover:bg-slate-50">
                        <span className="text-slate-700">Week {idx + 1}: <span className="font-medium">{t}</span></span>
                        <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                             <button className="text-slate-400 hover:text-red-500 p-1">
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
        
        <div className="mt-6 flex justify-end">
             <button className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm">
                <Save size={18} />
                <span>Save Changes</span>
             </button>
        </div>
       </div>

       <div className="bg-indigo-900 text-indigo-100 p-6 rounded-xl shadow-lg">
           <h3 className="text-lg font-bold text-white mb-2">System Health</h3>
           <div className="grid grid-cols-2 gap-4 mt-4">
               <div className="bg-indigo-800 p-4 rounded-lg">
                   <p className="text-xs uppercase tracking-wider opacity-70">Question Bank AI</p>
                   <p className="text-green-400 font-bold flex items-center mt-1">
                       <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                       Operational (Gemini 2.5)
                   </p>
               </div>
               <div className="bg-indigo-800 p-4 rounded-lg">
                   <p className="text-xs uppercase tracking-wider opacity-70">Database</p>
                    <p className="text-green-400 font-bold flex items-center mt-1">
                       <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                       Connected
                   </p>
               </div>
           </div>
       </div>
    </div>
  );
};